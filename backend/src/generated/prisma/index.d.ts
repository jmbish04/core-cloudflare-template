
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model Config
 * 
 */
export type Config = $Result.DefaultSelection<Prisma.$ConfigPayload>
/**
 * Model HealthTestDefinition
 * 
 */
export type HealthTestDefinition = $Result.DefaultSelection<Prisma.$HealthTestDefinitionPayload>
/**
 * Model HealthTestResult
 * 
 */
export type HealthTestResult = $Result.DefaultSelection<Prisma.$HealthTestResultPayload>
/**
 * Model HealthIncident
 * 
 */
export type HealthIncident = $Result.DefaultSelection<Prisma.$HealthIncidentPayload>
/**
 * Model HealthCheckRun
 * 
 */
export type HealthCheckRun = $Result.DefaultSelection<Prisma.$HealthCheckRunPayload>
/**
 * Model Thread
 * 
 */
export type Thread = $Result.DefaultSelection<Prisma.$ThreadPayload>
/**
 * Model Message
 * 
 */
export type Message = $Result.DefaultSelection<Prisma.$MessagePayload>
/**
 * Model AgentLog
 * 
 */
export type AgentLog = $Result.DefaultSelection<Prisma.$AgentLogPayload>
/**
 * Model Memory
 * 
 */
export type Memory = $Result.DefaultSelection<Prisma.$MemoryPayload>
/**
 * Model TemplateProject
 * 
 */
export type TemplateProject = $Result.DefaultSelection<Prisma.$TemplateProjectPayload>
/**
 * Model AnalyzerRun
 * 
 */
export type AnalyzerRun = $Result.DefaultSelection<Prisma.$AnalyzerRunPayload>
/**
 * Model Detection
 * 
 */
export type Detection = $Result.DefaultSelection<Prisma.$DetectionPayload>
/**
 * Model RepoInstruction
 * 
 */
export type RepoInstruction = $Result.DefaultSelection<Prisma.$RepoInstructionPayload>

/**
 * ##  Prisma Client ʲˢ
 * 
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 * 
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   * 
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): void;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb, ExtArgs>

      /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs>;

  /**
   * `prisma.config`: Exposes CRUD operations for the **Config** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Configs
    * const configs = await prisma.config.findMany()
    * ```
    */
  get config(): Prisma.ConfigDelegate<ExtArgs>;

  /**
   * `prisma.healthTestDefinition`: Exposes CRUD operations for the **HealthTestDefinition** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more HealthTestDefinitions
    * const healthTestDefinitions = await prisma.healthTestDefinition.findMany()
    * ```
    */
  get healthTestDefinition(): Prisma.HealthTestDefinitionDelegate<ExtArgs>;

  /**
   * `prisma.healthTestResult`: Exposes CRUD operations for the **HealthTestResult** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more HealthTestResults
    * const healthTestResults = await prisma.healthTestResult.findMany()
    * ```
    */
  get healthTestResult(): Prisma.HealthTestResultDelegate<ExtArgs>;

  /**
   * `prisma.healthIncident`: Exposes CRUD operations for the **HealthIncident** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more HealthIncidents
    * const healthIncidents = await prisma.healthIncident.findMany()
    * ```
    */
  get healthIncident(): Prisma.HealthIncidentDelegate<ExtArgs>;

  /**
   * `prisma.healthCheckRun`: Exposes CRUD operations for the **HealthCheckRun** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more HealthCheckRuns
    * const healthCheckRuns = await prisma.healthCheckRun.findMany()
    * ```
    */
  get healthCheckRun(): Prisma.HealthCheckRunDelegate<ExtArgs>;

  /**
   * `prisma.thread`: Exposes CRUD operations for the **Thread** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Threads
    * const threads = await prisma.thread.findMany()
    * ```
    */
  get thread(): Prisma.ThreadDelegate<ExtArgs>;

  /**
   * `prisma.message`: Exposes CRUD operations for the **Message** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Messages
    * const messages = await prisma.message.findMany()
    * ```
    */
  get message(): Prisma.MessageDelegate<ExtArgs>;

  /**
   * `prisma.agentLog`: Exposes CRUD operations for the **AgentLog** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AgentLogs
    * const agentLogs = await prisma.agentLog.findMany()
    * ```
    */
  get agentLog(): Prisma.AgentLogDelegate<ExtArgs>;

  /**
   * `prisma.memory`: Exposes CRUD operations for the **Memory** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Memories
    * const memories = await prisma.memory.findMany()
    * ```
    */
  get memory(): Prisma.MemoryDelegate<ExtArgs>;

  /**
   * `prisma.templateProject`: Exposes CRUD operations for the **TemplateProject** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more TemplateProjects
    * const templateProjects = await prisma.templateProject.findMany()
    * ```
    */
  get templateProject(): Prisma.TemplateProjectDelegate<ExtArgs>;

  /**
   * `prisma.analyzerRun`: Exposes CRUD operations for the **AnalyzerRun** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AnalyzerRuns
    * const analyzerRuns = await prisma.analyzerRun.findMany()
    * ```
    */
  get analyzerRun(): Prisma.AnalyzerRunDelegate<ExtArgs>;

  /**
   * `prisma.detection`: Exposes CRUD operations for the **Detection** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Detections
    * const detections = await prisma.detection.findMany()
    * ```
    */
  get detection(): Prisma.DetectionDelegate<ExtArgs>;

  /**
   * `prisma.repoInstruction`: Exposes CRUD operations for the **RepoInstruction** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more RepoInstructions
    * const repoInstructions = await prisma.repoInstruction.findMany()
    * ```
    */
  get repoInstruction(): Prisma.RepoInstructionDelegate<ExtArgs>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError
  export import NotFoundError = runtime.NotFoundError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics 
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 5.22.0
   * Query Engine version: 605197351a3c8bdd595af2d2a9bc3025bca48ea2
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion 

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? K : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    User: 'User',
    Config: 'Config',
    HealthTestDefinition: 'HealthTestDefinition',
    HealthTestResult: 'HealthTestResult',
    HealthIncident: 'HealthIncident',
    HealthCheckRun: 'HealthCheckRun',
    Thread: 'Thread',
    Message: 'Message',
    AgentLog: 'AgentLog',
    Memory: 'Memory',
    TemplateProject: 'TemplateProject',
    AnalyzerRun: 'AnalyzerRun',
    Detection: 'Detection',
    RepoInstruction: 'RepoInstruction'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb extends $Utils.Fn<{extArgs: $Extensions.InternalArgs, clientOptions: PrismaClientOptions }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], this['params']['clientOptions']>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, ClientOptions = {}> = {
    meta: {
      modelProps: "user" | "config" | "healthTestDefinition" | "healthTestResult" | "healthIncident" | "healthCheckRun" | "thread" | "message" | "agentLog" | "memory" | "templateProject" | "analyzerRun" | "detection" | "repoInstruction"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      Config: {
        payload: Prisma.$ConfigPayload<ExtArgs>
        fields: Prisma.ConfigFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ConfigFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConfigPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ConfigFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConfigPayload>
          }
          findFirst: {
            args: Prisma.ConfigFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConfigPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ConfigFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConfigPayload>
          }
          findMany: {
            args: Prisma.ConfigFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConfigPayload>[]
          }
          create: {
            args: Prisma.ConfigCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConfigPayload>
          }
          createMany: {
            args: Prisma.ConfigCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ConfigCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConfigPayload>[]
          }
          delete: {
            args: Prisma.ConfigDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConfigPayload>
          }
          update: {
            args: Prisma.ConfigUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConfigPayload>
          }
          deleteMany: {
            args: Prisma.ConfigDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ConfigUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ConfigUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConfigPayload>
          }
          aggregate: {
            args: Prisma.ConfigAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateConfig>
          }
          groupBy: {
            args: Prisma.ConfigGroupByArgs<ExtArgs>
            result: $Utils.Optional<ConfigGroupByOutputType>[]
          }
          count: {
            args: Prisma.ConfigCountArgs<ExtArgs>
            result: $Utils.Optional<ConfigCountAggregateOutputType> | number
          }
        }
      }
      HealthTestDefinition: {
        payload: Prisma.$HealthTestDefinitionPayload<ExtArgs>
        fields: Prisma.HealthTestDefinitionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.HealthTestDefinitionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthTestDefinitionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.HealthTestDefinitionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthTestDefinitionPayload>
          }
          findFirst: {
            args: Prisma.HealthTestDefinitionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthTestDefinitionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.HealthTestDefinitionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthTestDefinitionPayload>
          }
          findMany: {
            args: Prisma.HealthTestDefinitionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthTestDefinitionPayload>[]
          }
          create: {
            args: Prisma.HealthTestDefinitionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthTestDefinitionPayload>
          }
          createMany: {
            args: Prisma.HealthTestDefinitionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.HealthTestDefinitionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthTestDefinitionPayload>[]
          }
          delete: {
            args: Prisma.HealthTestDefinitionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthTestDefinitionPayload>
          }
          update: {
            args: Prisma.HealthTestDefinitionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthTestDefinitionPayload>
          }
          deleteMany: {
            args: Prisma.HealthTestDefinitionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.HealthTestDefinitionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.HealthTestDefinitionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthTestDefinitionPayload>
          }
          aggregate: {
            args: Prisma.HealthTestDefinitionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateHealthTestDefinition>
          }
          groupBy: {
            args: Prisma.HealthTestDefinitionGroupByArgs<ExtArgs>
            result: $Utils.Optional<HealthTestDefinitionGroupByOutputType>[]
          }
          count: {
            args: Prisma.HealthTestDefinitionCountArgs<ExtArgs>
            result: $Utils.Optional<HealthTestDefinitionCountAggregateOutputType> | number
          }
        }
      }
      HealthTestResult: {
        payload: Prisma.$HealthTestResultPayload<ExtArgs>
        fields: Prisma.HealthTestResultFieldRefs
        operations: {
          findUnique: {
            args: Prisma.HealthTestResultFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthTestResultPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.HealthTestResultFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthTestResultPayload>
          }
          findFirst: {
            args: Prisma.HealthTestResultFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthTestResultPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.HealthTestResultFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthTestResultPayload>
          }
          findMany: {
            args: Prisma.HealthTestResultFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthTestResultPayload>[]
          }
          create: {
            args: Prisma.HealthTestResultCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthTestResultPayload>
          }
          createMany: {
            args: Prisma.HealthTestResultCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.HealthTestResultCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthTestResultPayload>[]
          }
          delete: {
            args: Prisma.HealthTestResultDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthTestResultPayload>
          }
          update: {
            args: Prisma.HealthTestResultUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthTestResultPayload>
          }
          deleteMany: {
            args: Prisma.HealthTestResultDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.HealthTestResultUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.HealthTestResultUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthTestResultPayload>
          }
          aggregate: {
            args: Prisma.HealthTestResultAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateHealthTestResult>
          }
          groupBy: {
            args: Prisma.HealthTestResultGroupByArgs<ExtArgs>
            result: $Utils.Optional<HealthTestResultGroupByOutputType>[]
          }
          count: {
            args: Prisma.HealthTestResultCountArgs<ExtArgs>
            result: $Utils.Optional<HealthTestResultCountAggregateOutputType> | number
          }
        }
      }
      HealthIncident: {
        payload: Prisma.$HealthIncidentPayload<ExtArgs>
        fields: Prisma.HealthIncidentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.HealthIncidentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthIncidentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.HealthIncidentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthIncidentPayload>
          }
          findFirst: {
            args: Prisma.HealthIncidentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthIncidentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.HealthIncidentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthIncidentPayload>
          }
          findMany: {
            args: Prisma.HealthIncidentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthIncidentPayload>[]
          }
          create: {
            args: Prisma.HealthIncidentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthIncidentPayload>
          }
          createMany: {
            args: Prisma.HealthIncidentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.HealthIncidentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthIncidentPayload>[]
          }
          delete: {
            args: Prisma.HealthIncidentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthIncidentPayload>
          }
          update: {
            args: Prisma.HealthIncidentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthIncidentPayload>
          }
          deleteMany: {
            args: Prisma.HealthIncidentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.HealthIncidentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.HealthIncidentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthIncidentPayload>
          }
          aggregate: {
            args: Prisma.HealthIncidentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateHealthIncident>
          }
          groupBy: {
            args: Prisma.HealthIncidentGroupByArgs<ExtArgs>
            result: $Utils.Optional<HealthIncidentGroupByOutputType>[]
          }
          count: {
            args: Prisma.HealthIncidentCountArgs<ExtArgs>
            result: $Utils.Optional<HealthIncidentCountAggregateOutputType> | number
          }
        }
      }
      HealthCheckRun: {
        payload: Prisma.$HealthCheckRunPayload<ExtArgs>
        fields: Prisma.HealthCheckRunFieldRefs
        operations: {
          findUnique: {
            args: Prisma.HealthCheckRunFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthCheckRunPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.HealthCheckRunFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthCheckRunPayload>
          }
          findFirst: {
            args: Prisma.HealthCheckRunFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthCheckRunPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.HealthCheckRunFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthCheckRunPayload>
          }
          findMany: {
            args: Prisma.HealthCheckRunFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthCheckRunPayload>[]
          }
          create: {
            args: Prisma.HealthCheckRunCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthCheckRunPayload>
          }
          createMany: {
            args: Prisma.HealthCheckRunCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.HealthCheckRunCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthCheckRunPayload>[]
          }
          delete: {
            args: Prisma.HealthCheckRunDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthCheckRunPayload>
          }
          update: {
            args: Prisma.HealthCheckRunUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthCheckRunPayload>
          }
          deleteMany: {
            args: Prisma.HealthCheckRunDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.HealthCheckRunUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.HealthCheckRunUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthCheckRunPayload>
          }
          aggregate: {
            args: Prisma.HealthCheckRunAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateHealthCheckRun>
          }
          groupBy: {
            args: Prisma.HealthCheckRunGroupByArgs<ExtArgs>
            result: $Utils.Optional<HealthCheckRunGroupByOutputType>[]
          }
          count: {
            args: Prisma.HealthCheckRunCountArgs<ExtArgs>
            result: $Utils.Optional<HealthCheckRunCountAggregateOutputType> | number
          }
        }
      }
      Thread: {
        payload: Prisma.$ThreadPayload<ExtArgs>
        fields: Prisma.ThreadFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ThreadFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ThreadPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ThreadFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ThreadPayload>
          }
          findFirst: {
            args: Prisma.ThreadFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ThreadPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ThreadFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ThreadPayload>
          }
          findMany: {
            args: Prisma.ThreadFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ThreadPayload>[]
          }
          create: {
            args: Prisma.ThreadCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ThreadPayload>
          }
          createMany: {
            args: Prisma.ThreadCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ThreadCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ThreadPayload>[]
          }
          delete: {
            args: Prisma.ThreadDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ThreadPayload>
          }
          update: {
            args: Prisma.ThreadUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ThreadPayload>
          }
          deleteMany: {
            args: Prisma.ThreadDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ThreadUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ThreadUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ThreadPayload>
          }
          aggregate: {
            args: Prisma.ThreadAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateThread>
          }
          groupBy: {
            args: Prisma.ThreadGroupByArgs<ExtArgs>
            result: $Utils.Optional<ThreadGroupByOutputType>[]
          }
          count: {
            args: Prisma.ThreadCountArgs<ExtArgs>
            result: $Utils.Optional<ThreadCountAggregateOutputType> | number
          }
        }
      }
      Message: {
        payload: Prisma.$MessagePayload<ExtArgs>
        fields: Prisma.MessageFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MessageFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MessagePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MessageFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MessagePayload>
          }
          findFirst: {
            args: Prisma.MessageFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MessagePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MessageFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MessagePayload>
          }
          findMany: {
            args: Prisma.MessageFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MessagePayload>[]
          }
          create: {
            args: Prisma.MessageCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MessagePayload>
          }
          createMany: {
            args: Prisma.MessageCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MessageCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MessagePayload>[]
          }
          delete: {
            args: Prisma.MessageDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MessagePayload>
          }
          update: {
            args: Prisma.MessageUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MessagePayload>
          }
          deleteMany: {
            args: Prisma.MessageDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MessageUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.MessageUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MessagePayload>
          }
          aggregate: {
            args: Prisma.MessageAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMessage>
          }
          groupBy: {
            args: Prisma.MessageGroupByArgs<ExtArgs>
            result: $Utils.Optional<MessageGroupByOutputType>[]
          }
          count: {
            args: Prisma.MessageCountArgs<ExtArgs>
            result: $Utils.Optional<MessageCountAggregateOutputType> | number
          }
        }
      }
      AgentLog: {
        payload: Prisma.$AgentLogPayload<ExtArgs>
        fields: Prisma.AgentLogFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AgentLogFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentLogPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AgentLogFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentLogPayload>
          }
          findFirst: {
            args: Prisma.AgentLogFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentLogPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AgentLogFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentLogPayload>
          }
          findMany: {
            args: Prisma.AgentLogFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentLogPayload>[]
          }
          create: {
            args: Prisma.AgentLogCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentLogPayload>
          }
          createMany: {
            args: Prisma.AgentLogCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AgentLogCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentLogPayload>[]
          }
          delete: {
            args: Prisma.AgentLogDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentLogPayload>
          }
          update: {
            args: Prisma.AgentLogUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentLogPayload>
          }
          deleteMany: {
            args: Prisma.AgentLogDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AgentLogUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.AgentLogUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentLogPayload>
          }
          aggregate: {
            args: Prisma.AgentLogAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAgentLog>
          }
          groupBy: {
            args: Prisma.AgentLogGroupByArgs<ExtArgs>
            result: $Utils.Optional<AgentLogGroupByOutputType>[]
          }
          count: {
            args: Prisma.AgentLogCountArgs<ExtArgs>
            result: $Utils.Optional<AgentLogCountAggregateOutputType> | number
          }
        }
      }
      Memory: {
        payload: Prisma.$MemoryPayload<ExtArgs>
        fields: Prisma.MemoryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MemoryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MemoryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MemoryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MemoryPayload>
          }
          findFirst: {
            args: Prisma.MemoryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MemoryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MemoryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MemoryPayload>
          }
          findMany: {
            args: Prisma.MemoryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MemoryPayload>[]
          }
          create: {
            args: Prisma.MemoryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MemoryPayload>
          }
          createMany: {
            args: Prisma.MemoryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MemoryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MemoryPayload>[]
          }
          delete: {
            args: Prisma.MemoryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MemoryPayload>
          }
          update: {
            args: Prisma.MemoryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MemoryPayload>
          }
          deleteMany: {
            args: Prisma.MemoryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MemoryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.MemoryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MemoryPayload>
          }
          aggregate: {
            args: Prisma.MemoryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMemory>
          }
          groupBy: {
            args: Prisma.MemoryGroupByArgs<ExtArgs>
            result: $Utils.Optional<MemoryGroupByOutputType>[]
          }
          count: {
            args: Prisma.MemoryCountArgs<ExtArgs>
            result: $Utils.Optional<MemoryCountAggregateOutputType> | number
          }
        }
      }
      TemplateProject: {
        payload: Prisma.$TemplateProjectPayload<ExtArgs>
        fields: Prisma.TemplateProjectFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TemplateProjectFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TemplateProjectPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TemplateProjectFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TemplateProjectPayload>
          }
          findFirst: {
            args: Prisma.TemplateProjectFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TemplateProjectPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TemplateProjectFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TemplateProjectPayload>
          }
          findMany: {
            args: Prisma.TemplateProjectFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TemplateProjectPayload>[]
          }
          create: {
            args: Prisma.TemplateProjectCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TemplateProjectPayload>
          }
          createMany: {
            args: Prisma.TemplateProjectCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TemplateProjectCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TemplateProjectPayload>[]
          }
          delete: {
            args: Prisma.TemplateProjectDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TemplateProjectPayload>
          }
          update: {
            args: Prisma.TemplateProjectUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TemplateProjectPayload>
          }
          deleteMany: {
            args: Prisma.TemplateProjectDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TemplateProjectUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.TemplateProjectUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TemplateProjectPayload>
          }
          aggregate: {
            args: Prisma.TemplateProjectAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTemplateProject>
          }
          groupBy: {
            args: Prisma.TemplateProjectGroupByArgs<ExtArgs>
            result: $Utils.Optional<TemplateProjectGroupByOutputType>[]
          }
          count: {
            args: Prisma.TemplateProjectCountArgs<ExtArgs>
            result: $Utils.Optional<TemplateProjectCountAggregateOutputType> | number
          }
        }
      }
      AnalyzerRun: {
        payload: Prisma.$AnalyzerRunPayload<ExtArgs>
        fields: Prisma.AnalyzerRunFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AnalyzerRunFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalyzerRunPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AnalyzerRunFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalyzerRunPayload>
          }
          findFirst: {
            args: Prisma.AnalyzerRunFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalyzerRunPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AnalyzerRunFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalyzerRunPayload>
          }
          findMany: {
            args: Prisma.AnalyzerRunFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalyzerRunPayload>[]
          }
          create: {
            args: Prisma.AnalyzerRunCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalyzerRunPayload>
          }
          createMany: {
            args: Prisma.AnalyzerRunCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AnalyzerRunCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalyzerRunPayload>[]
          }
          delete: {
            args: Prisma.AnalyzerRunDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalyzerRunPayload>
          }
          update: {
            args: Prisma.AnalyzerRunUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalyzerRunPayload>
          }
          deleteMany: {
            args: Prisma.AnalyzerRunDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AnalyzerRunUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.AnalyzerRunUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalyzerRunPayload>
          }
          aggregate: {
            args: Prisma.AnalyzerRunAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAnalyzerRun>
          }
          groupBy: {
            args: Prisma.AnalyzerRunGroupByArgs<ExtArgs>
            result: $Utils.Optional<AnalyzerRunGroupByOutputType>[]
          }
          count: {
            args: Prisma.AnalyzerRunCountArgs<ExtArgs>
            result: $Utils.Optional<AnalyzerRunCountAggregateOutputType> | number
          }
        }
      }
      Detection: {
        payload: Prisma.$DetectionPayload<ExtArgs>
        fields: Prisma.DetectionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DetectionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DetectionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DetectionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DetectionPayload>
          }
          findFirst: {
            args: Prisma.DetectionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DetectionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DetectionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DetectionPayload>
          }
          findMany: {
            args: Prisma.DetectionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DetectionPayload>[]
          }
          create: {
            args: Prisma.DetectionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DetectionPayload>
          }
          createMany: {
            args: Prisma.DetectionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DetectionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DetectionPayload>[]
          }
          delete: {
            args: Prisma.DetectionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DetectionPayload>
          }
          update: {
            args: Prisma.DetectionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DetectionPayload>
          }
          deleteMany: {
            args: Prisma.DetectionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DetectionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.DetectionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DetectionPayload>
          }
          aggregate: {
            args: Prisma.DetectionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDetection>
          }
          groupBy: {
            args: Prisma.DetectionGroupByArgs<ExtArgs>
            result: $Utils.Optional<DetectionGroupByOutputType>[]
          }
          count: {
            args: Prisma.DetectionCountArgs<ExtArgs>
            result: $Utils.Optional<DetectionCountAggregateOutputType> | number
          }
        }
      }
      RepoInstruction: {
        payload: Prisma.$RepoInstructionPayload<ExtArgs>
        fields: Prisma.RepoInstructionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RepoInstructionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RepoInstructionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RepoInstructionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RepoInstructionPayload>
          }
          findFirst: {
            args: Prisma.RepoInstructionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RepoInstructionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RepoInstructionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RepoInstructionPayload>
          }
          findMany: {
            args: Prisma.RepoInstructionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RepoInstructionPayload>[]
          }
          create: {
            args: Prisma.RepoInstructionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RepoInstructionPayload>
          }
          createMany: {
            args: Prisma.RepoInstructionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RepoInstructionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RepoInstructionPayload>[]
          }
          delete: {
            args: Prisma.RepoInstructionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RepoInstructionPayload>
          }
          update: {
            args: Prisma.RepoInstructionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RepoInstructionPayload>
          }
          deleteMany: {
            args: Prisma.RepoInstructionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RepoInstructionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.RepoInstructionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RepoInstructionPayload>
          }
          aggregate: {
            args: Prisma.RepoInstructionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRepoInstruction>
          }
          groupBy: {
            args: Prisma.RepoInstructionGroupByArgs<ExtArgs>
            result: $Utils.Optional<RepoInstructionGroupByOutputType>[]
          }
          count: {
            args: Prisma.RepoInstructionCountArgs<ExtArgs>
            result: $Utils.Optional<RepoInstructionCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.DriverAdapter | null
  }


  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type HealthTestDefinitionCountOutputType
   */

  export type HealthTestDefinitionCountOutputType = {
    results: number
  }

  export type HealthTestDefinitionCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    results?: boolean | HealthTestDefinitionCountOutputTypeCountResultsArgs
  }

  // Custom InputTypes
  /**
   * HealthTestDefinitionCountOutputType without action
   */
  export type HealthTestDefinitionCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthTestDefinitionCountOutputType
     */
    select?: HealthTestDefinitionCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * HealthTestDefinitionCountOutputType without action
   */
  export type HealthTestDefinitionCountOutputTypeCountResultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: HealthTestResultWhereInput
  }


  /**
   * Count Type HealthCheckRunCountOutputType
   */

  export type HealthCheckRunCountOutputType = {
    results: number
  }

  export type HealthCheckRunCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    results?: boolean | HealthCheckRunCountOutputTypeCountResultsArgs
  }

  // Custom InputTypes
  /**
   * HealthCheckRunCountOutputType without action
   */
  export type HealthCheckRunCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthCheckRunCountOutputType
     */
    select?: HealthCheckRunCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * HealthCheckRunCountOutputType without action
   */
  export type HealthCheckRunCountOutputTypeCountResultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: HealthTestResultWhereInput
  }


  /**
   * Count Type ThreadCountOutputType
   */

  export type ThreadCountOutputType = {
    messages: number
  }

  export type ThreadCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    messages?: boolean | ThreadCountOutputTypeCountMessagesArgs
  }

  // Custom InputTypes
  /**
   * ThreadCountOutputType without action
   */
  export type ThreadCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ThreadCountOutputType
     */
    select?: ThreadCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ThreadCountOutputType without action
   */
  export type ThreadCountOutputTypeCountMessagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MessageWhereInput
  }


  /**
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserMinAggregateOutputType = {
    id: string | null
    name: string | null
    email: string | null
    createdAt: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: string | null
    name: string | null
    email: string | null
    createdAt: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    name: number
    email: number
    createdAt: number
    _all: number
  }


  export type UserMinAggregateInputType = {
    id?: true
    name?: true
    email?: true
    createdAt?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    name?: true
    email?: true
    createdAt?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    name?: true
    email?: true
    createdAt?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: string
    name: string
    email: string
    createdAt: Date
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    name?: boolean
    email?: boolean
    createdAt?: boolean
  }


  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      email: string
      createdAt: Date
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */ 
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'String'>
    readonly name: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
  }


  /**
   * Model Config
   */

  export type AggregateConfig = {
    _count: ConfigCountAggregateOutputType | null
    _min: ConfigMinAggregateOutputType | null
    _max: ConfigMaxAggregateOutputType | null
  }

  export type ConfigMinAggregateOutputType = {
    id: string | null
    key: string | null
    value: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ConfigMaxAggregateOutputType = {
    id: string | null
    key: string | null
    value: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ConfigCountAggregateOutputType = {
    id: number
    key: number
    value: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ConfigMinAggregateInputType = {
    id?: true
    key?: true
    value?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ConfigMaxAggregateInputType = {
    id?: true
    key?: true
    value?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ConfigCountAggregateInputType = {
    id?: true
    key?: true
    value?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ConfigAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Config to aggregate.
     */
    where?: ConfigWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Configs to fetch.
     */
    orderBy?: ConfigOrderByWithRelationInput | ConfigOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ConfigWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Configs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Configs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Configs
    **/
    _count?: true | ConfigCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ConfigMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ConfigMaxAggregateInputType
  }

  export type GetConfigAggregateType<T extends ConfigAggregateArgs> = {
        [P in keyof T & keyof AggregateConfig]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateConfig[P]>
      : GetScalarType<T[P], AggregateConfig[P]>
  }




  export type ConfigGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ConfigWhereInput
    orderBy?: ConfigOrderByWithAggregationInput | ConfigOrderByWithAggregationInput[]
    by: ConfigScalarFieldEnum[] | ConfigScalarFieldEnum
    having?: ConfigScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ConfigCountAggregateInputType | true
    _min?: ConfigMinAggregateInputType
    _max?: ConfigMaxAggregateInputType
  }

  export type ConfigGroupByOutputType = {
    id: string
    key: string
    value: string
    createdAt: Date
    updatedAt: Date
    _count: ConfigCountAggregateOutputType | null
    _min: ConfigMinAggregateOutputType | null
    _max: ConfigMaxAggregateOutputType | null
  }

  type GetConfigGroupByPayload<T extends ConfigGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ConfigGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ConfigGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ConfigGroupByOutputType[P]>
            : GetScalarType<T[P], ConfigGroupByOutputType[P]>
        }
      >
    >


  export type ConfigSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    key?: boolean
    value?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["config"]>

  export type ConfigSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    key?: boolean
    value?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["config"]>

  export type ConfigSelectScalar = {
    id?: boolean
    key?: boolean
    value?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }


  export type $ConfigPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Config"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      key: string
      value: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["config"]>
    composites: {}
  }

  type ConfigGetPayload<S extends boolean | null | undefined | ConfigDefaultArgs> = $Result.GetResult<Prisma.$ConfigPayload, S>

  type ConfigCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ConfigFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ConfigCountAggregateInputType | true
    }

  export interface ConfigDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Config'], meta: { name: 'Config' } }
    /**
     * Find zero or one Config that matches the filter.
     * @param {ConfigFindUniqueArgs} args - Arguments to find a Config
     * @example
     * // Get one Config
     * const config = await prisma.config.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ConfigFindUniqueArgs>(args: SelectSubset<T, ConfigFindUniqueArgs<ExtArgs>>): Prisma__ConfigClient<$Result.GetResult<Prisma.$ConfigPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Config that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ConfigFindUniqueOrThrowArgs} args - Arguments to find a Config
     * @example
     * // Get one Config
     * const config = await prisma.config.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ConfigFindUniqueOrThrowArgs>(args: SelectSubset<T, ConfigFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ConfigClient<$Result.GetResult<Prisma.$ConfigPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Config that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConfigFindFirstArgs} args - Arguments to find a Config
     * @example
     * // Get one Config
     * const config = await prisma.config.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ConfigFindFirstArgs>(args?: SelectSubset<T, ConfigFindFirstArgs<ExtArgs>>): Prisma__ConfigClient<$Result.GetResult<Prisma.$ConfigPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Config that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConfigFindFirstOrThrowArgs} args - Arguments to find a Config
     * @example
     * // Get one Config
     * const config = await prisma.config.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ConfigFindFirstOrThrowArgs>(args?: SelectSubset<T, ConfigFindFirstOrThrowArgs<ExtArgs>>): Prisma__ConfigClient<$Result.GetResult<Prisma.$ConfigPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Configs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConfigFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Configs
     * const configs = await prisma.config.findMany()
     * 
     * // Get first 10 Configs
     * const configs = await prisma.config.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const configWithIdOnly = await prisma.config.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ConfigFindManyArgs>(args?: SelectSubset<T, ConfigFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ConfigPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Config.
     * @param {ConfigCreateArgs} args - Arguments to create a Config.
     * @example
     * // Create one Config
     * const Config = await prisma.config.create({
     *   data: {
     *     // ... data to create a Config
     *   }
     * })
     * 
     */
    create<T extends ConfigCreateArgs>(args: SelectSubset<T, ConfigCreateArgs<ExtArgs>>): Prisma__ConfigClient<$Result.GetResult<Prisma.$ConfigPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Configs.
     * @param {ConfigCreateManyArgs} args - Arguments to create many Configs.
     * @example
     * // Create many Configs
     * const config = await prisma.config.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ConfigCreateManyArgs>(args?: SelectSubset<T, ConfigCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Configs and returns the data saved in the database.
     * @param {ConfigCreateManyAndReturnArgs} args - Arguments to create many Configs.
     * @example
     * // Create many Configs
     * const config = await prisma.config.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Configs and only return the `id`
     * const configWithIdOnly = await prisma.config.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ConfigCreateManyAndReturnArgs>(args?: SelectSubset<T, ConfigCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ConfigPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Config.
     * @param {ConfigDeleteArgs} args - Arguments to delete one Config.
     * @example
     * // Delete one Config
     * const Config = await prisma.config.delete({
     *   where: {
     *     // ... filter to delete one Config
     *   }
     * })
     * 
     */
    delete<T extends ConfigDeleteArgs>(args: SelectSubset<T, ConfigDeleteArgs<ExtArgs>>): Prisma__ConfigClient<$Result.GetResult<Prisma.$ConfigPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Config.
     * @param {ConfigUpdateArgs} args - Arguments to update one Config.
     * @example
     * // Update one Config
     * const config = await prisma.config.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ConfigUpdateArgs>(args: SelectSubset<T, ConfigUpdateArgs<ExtArgs>>): Prisma__ConfigClient<$Result.GetResult<Prisma.$ConfigPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Configs.
     * @param {ConfigDeleteManyArgs} args - Arguments to filter Configs to delete.
     * @example
     * // Delete a few Configs
     * const { count } = await prisma.config.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ConfigDeleteManyArgs>(args?: SelectSubset<T, ConfigDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Configs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConfigUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Configs
     * const config = await prisma.config.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ConfigUpdateManyArgs>(args: SelectSubset<T, ConfigUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Config.
     * @param {ConfigUpsertArgs} args - Arguments to update or create a Config.
     * @example
     * // Update or create a Config
     * const config = await prisma.config.upsert({
     *   create: {
     *     // ... data to create a Config
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Config we want to update
     *   }
     * })
     */
    upsert<T extends ConfigUpsertArgs>(args: SelectSubset<T, ConfigUpsertArgs<ExtArgs>>): Prisma__ConfigClient<$Result.GetResult<Prisma.$ConfigPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Configs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConfigCountArgs} args - Arguments to filter Configs to count.
     * @example
     * // Count the number of Configs
     * const count = await prisma.config.count({
     *   where: {
     *     // ... the filter for the Configs we want to count
     *   }
     * })
    **/
    count<T extends ConfigCountArgs>(
      args?: Subset<T, ConfigCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ConfigCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Config.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConfigAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ConfigAggregateArgs>(args: Subset<T, ConfigAggregateArgs>): Prisma.PrismaPromise<GetConfigAggregateType<T>>

    /**
     * Group by Config.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConfigGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ConfigGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ConfigGroupByArgs['orderBy'] }
        : { orderBy?: ConfigGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ConfigGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetConfigGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Config model
   */
  readonly fields: ConfigFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Config.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ConfigClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Config model
   */ 
  interface ConfigFieldRefs {
    readonly id: FieldRef<"Config", 'String'>
    readonly key: FieldRef<"Config", 'String'>
    readonly value: FieldRef<"Config", 'String'>
    readonly createdAt: FieldRef<"Config", 'DateTime'>
    readonly updatedAt: FieldRef<"Config", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Config findUnique
   */
  export type ConfigFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Config
     */
    select?: ConfigSelect<ExtArgs> | null
    /**
     * Filter, which Config to fetch.
     */
    where: ConfigWhereUniqueInput
  }

  /**
   * Config findUniqueOrThrow
   */
  export type ConfigFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Config
     */
    select?: ConfigSelect<ExtArgs> | null
    /**
     * Filter, which Config to fetch.
     */
    where: ConfigWhereUniqueInput
  }

  /**
   * Config findFirst
   */
  export type ConfigFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Config
     */
    select?: ConfigSelect<ExtArgs> | null
    /**
     * Filter, which Config to fetch.
     */
    where?: ConfigWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Configs to fetch.
     */
    orderBy?: ConfigOrderByWithRelationInput | ConfigOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Configs.
     */
    cursor?: ConfigWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Configs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Configs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Configs.
     */
    distinct?: ConfigScalarFieldEnum | ConfigScalarFieldEnum[]
  }

  /**
   * Config findFirstOrThrow
   */
  export type ConfigFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Config
     */
    select?: ConfigSelect<ExtArgs> | null
    /**
     * Filter, which Config to fetch.
     */
    where?: ConfigWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Configs to fetch.
     */
    orderBy?: ConfigOrderByWithRelationInput | ConfigOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Configs.
     */
    cursor?: ConfigWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Configs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Configs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Configs.
     */
    distinct?: ConfigScalarFieldEnum | ConfigScalarFieldEnum[]
  }

  /**
   * Config findMany
   */
  export type ConfigFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Config
     */
    select?: ConfigSelect<ExtArgs> | null
    /**
     * Filter, which Configs to fetch.
     */
    where?: ConfigWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Configs to fetch.
     */
    orderBy?: ConfigOrderByWithRelationInput | ConfigOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Configs.
     */
    cursor?: ConfigWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Configs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Configs.
     */
    skip?: number
    distinct?: ConfigScalarFieldEnum | ConfigScalarFieldEnum[]
  }

  /**
   * Config create
   */
  export type ConfigCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Config
     */
    select?: ConfigSelect<ExtArgs> | null
    /**
     * The data needed to create a Config.
     */
    data: XOR<ConfigCreateInput, ConfigUncheckedCreateInput>
  }

  /**
   * Config createMany
   */
  export type ConfigCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Configs.
     */
    data: ConfigCreateManyInput | ConfigCreateManyInput[]
  }

  /**
   * Config createManyAndReturn
   */
  export type ConfigCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Config
     */
    select?: ConfigSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Configs.
     */
    data: ConfigCreateManyInput | ConfigCreateManyInput[]
  }

  /**
   * Config update
   */
  export type ConfigUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Config
     */
    select?: ConfigSelect<ExtArgs> | null
    /**
     * The data needed to update a Config.
     */
    data: XOR<ConfigUpdateInput, ConfigUncheckedUpdateInput>
    /**
     * Choose, which Config to update.
     */
    where: ConfigWhereUniqueInput
  }

  /**
   * Config updateMany
   */
  export type ConfigUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Configs.
     */
    data: XOR<ConfigUpdateManyMutationInput, ConfigUncheckedUpdateManyInput>
    /**
     * Filter which Configs to update
     */
    where?: ConfigWhereInput
  }

  /**
   * Config upsert
   */
  export type ConfigUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Config
     */
    select?: ConfigSelect<ExtArgs> | null
    /**
     * The filter to search for the Config to update in case it exists.
     */
    where: ConfigWhereUniqueInput
    /**
     * In case the Config found by the `where` argument doesn't exist, create a new Config with this data.
     */
    create: XOR<ConfigCreateInput, ConfigUncheckedCreateInput>
    /**
     * In case the Config was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ConfigUpdateInput, ConfigUncheckedUpdateInput>
  }

  /**
   * Config delete
   */
  export type ConfigDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Config
     */
    select?: ConfigSelect<ExtArgs> | null
    /**
     * Filter which Config to delete.
     */
    where: ConfigWhereUniqueInput
  }

  /**
   * Config deleteMany
   */
  export type ConfigDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Configs to delete
     */
    where?: ConfigWhereInput
  }

  /**
   * Config without action
   */
  export type ConfigDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Config
     */
    select?: ConfigSelect<ExtArgs> | null
  }


  /**
   * Model HealthTestDefinition
   */

  export type AggregateHealthTestDefinition = {
    _count: HealthTestDefinitionCountAggregateOutputType | null
    _avg: HealthTestDefinitionAvgAggregateOutputType | null
    _sum: HealthTestDefinitionSumAggregateOutputType | null
    _min: HealthTestDefinitionMinAggregateOutputType | null
    _max: HealthTestDefinitionMaxAggregateOutputType | null
  }

  export type HealthTestDefinitionAvgAggregateOutputType = {
    expected_status: number | null
  }

  export type HealthTestDefinitionSumAggregateOutputType = {
    expected_status: number | null
  }

  export type HealthTestDefinitionMinAggregateOutputType = {
    id: string | null
    name: string | null
    target_url: string | null
    method: string | null
    expected_status: number | null
    frequency_cron: string | null
    critical_level: string | null
    is_active: boolean | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type HealthTestDefinitionMaxAggregateOutputType = {
    id: string | null
    name: string | null
    target_url: string | null
    method: string | null
    expected_status: number | null
    frequency_cron: string | null
    critical_level: string | null
    is_active: boolean | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type HealthTestDefinitionCountAggregateOutputType = {
    id: number
    name: number
    target_url: number
    method: number
    expected_status: number
    frequency_cron: number
    critical_level: number
    is_active: number
    created_at: number
    updated_at: number
    _all: number
  }


  export type HealthTestDefinitionAvgAggregateInputType = {
    expected_status?: true
  }

  export type HealthTestDefinitionSumAggregateInputType = {
    expected_status?: true
  }

  export type HealthTestDefinitionMinAggregateInputType = {
    id?: true
    name?: true
    target_url?: true
    method?: true
    expected_status?: true
    frequency_cron?: true
    critical_level?: true
    is_active?: true
    created_at?: true
    updated_at?: true
  }

  export type HealthTestDefinitionMaxAggregateInputType = {
    id?: true
    name?: true
    target_url?: true
    method?: true
    expected_status?: true
    frequency_cron?: true
    critical_level?: true
    is_active?: true
    created_at?: true
    updated_at?: true
  }

  export type HealthTestDefinitionCountAggregateInputType = {
    id?: true
    name?: true
    target_url?: true
    method?: true
    expected_status?: true
    frequency_cron?: true
    critical_level?: true
    is_active?: true
    created_at?: true
    updated_at?: true
    _all?: true
  }

  export type HealthTestDefinitionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which HealthTestDefinition to aggregate.
     */
    where?: HealthTestDefinitionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HealthTestDefinitions to fetch.
     */
    orderBy?: HealthTestDefinitionOrderByWithRelationInput | HealthTestDefinitionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: HealthTestDefinitionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HealthTestDefinitions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HealthTestDefinitions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned HealthTestDefinitions
    **/
    _count?: true | HealthTestDefinitionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: HealthTestDefinitionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: HealthTestDefinitionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: HealthTestDefinitionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: HealthTestDefinitionMaxAggregateInputType
  }

  export type GetHealthTestDefinitionAggregateType<T extends HealthTestDefinitionAggregateArgs> = {
        [P in keyof T & keyof AggregateHealthTestDefinition]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateHealthTestDefinition[P]>
      : GetScalarType<T[P], AggregateHealthTestDefinition[P]>
  }




  export type HealthTestDefinitionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: HealthTestDefinitionWhereInput
    orderBy?: HealthTestDefinitionOrderByWithAggregationInput | HealthTestDefinitionOrderByWithAggregationInput[]
    by: HealthTestDefinitionScalarFieldEnum[] | HealthTestDefinitionScalarFieldEnum
    having?: HealthTestDefinitionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: HealthTestDefinitionCountAggregateInputType | true
    _avg?: HealthTestDefinitionAvgAggregateInputType
    _sum?: HealthTestDefinitionSumAggregateInputType
    _min?: HealthTestDefinitionMinAggregateInputType
    _max?: HealthTestDefinitionMaxAggregateInputType
  }

  export type HealthTestDefinitionGroupByOutputType = {
    id: string
    name: string
    target_url: string | null
    method: string
    expected_status: number
    frequency_cron: string | null
    critical_level: string
    is_active: boolean
    created_at: Date
    updated_at: Date
    _count: HealthTestDefinitionCountAggregateOutputType | null
    _avg: HealthTestDefinitionAvgAggregateOutputType | null
    _sum: HealthTestDefinitionSumAggregateOutputType | null
    _min: HealthTestDefinitionMinAggregateOutputType | null
    _max: HealthTestDefinitionMaxAggregateOutputType | null
  }

  type GetHealthTestDefinitionGroupByPayload<T extends HealthTestDefinitionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<HealthTestDefinitionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof HealthTestDefinitionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], HealthTestDefinitionGroupByOutputType[P]>
            : GetScalarType<T[P], HealthTestDefinitionGroupByOutputType[P]>
        }
      >
    >


  export type HealthTestDefinitionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    target_url?: boolean
    method?: boolean
    expected_status?: boolean
    frequency_cron?: boolean
    critical_level?: boolean
    is_active?: boolean
    created_at?: boolean
    updated_at?: boolean
    results?: boolean | HealthTestDefinition$resultsArgs<ExtArgs>
    _count?: boolean | HealthTestDefinitionCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["healthTestDefinition"]>

  export type HealthTestDefinitionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    target_url?: boolean
    method?: boolean
    expected_status?: boolean
    frequency_cron?: boolean
    critical_level?: boolean
    is_active?: boolean
    created_at?: boolean
    updated_at?: boolean
  }, ExtArgs["result"]["healthTestDefinition"]>

  export type HealthTestDefinitionSelectScalar = {
    id?: boolean
    name?: boolean
    target_url?: boolean
    method?: boolean
    expected_status?: boolean
    frequency_cron?: boolean
    critical_level?: boolean
    is_active?: boolean
    created_at?: boolean
    updated_at?: boolean
  }

  export type HealthTestDefinitionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    results?: boolean | HealthTestDefinition$resultsArgs<ExtArgs>
    _count?: boolean | HealthTestDefinitionCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type HealthTestDefinitionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $HealthTestDefinitionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "HealthTestDefinition"
    objects: {
      results: Prisma.$HealthTestResultPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      target_url: string | null
      method: string
      expected_status: number
      frequency_cron: string | null
      critical_level: string
      is_active: boolean
      created_at: Date
      updated_at: Date
    }, ExtArgs["result"]["healthTestDefinition"]>
    composites: {}
  }

  type HealthTestDefinitionGetPayload<S extends boolean | null | undefined | HealthTestDefinitionDefaultArgs> = $Result.GetResult<Prisma.$HealthTestDefinitionPayload, S>

  type HealthTestDefinitionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<HealthTestDefinitionFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: HealthTestDefinitionCountAggregateInputType | true
    }

  export interface HealthTestDefinitionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['HealthTestDefinition'], meta: { name: 'HealthTestDefinition' } }
    /**
     * Find zero or one HealthTestDefinition that matches the filter.
     * @param {HealthTestDefinitionFindUniqueArgs} args - Arguments to find a HealthTestDefinition
     * @example
     * // Get one HealthTestDefinition
     * const healthTestDefinition = await prisma.healthTestDefinition.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends HealthTestDefinitionFindUniqueArgs>(args: SelectSubset<T, HealthTestDefinitionFindUniqueArgs<ExtArgs>>): Prisma__HealthTestDefinitionClient<$Result.GetResult<Prisma.$HealthTestDefinitionPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one HealthTestDefinition that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {HealthTestDefinitionFindUniqueOrThrowArgs} args - Arguments to find a HealthTestDefinition
     * @example
     * // Get one HealthTestDefinition
     * const healthTestDefinition = await prisma.healthTestDefinition.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends HealthTestDefinitionFindUniqueOrThrowArgs>(args: SelectSubset<T, HealthTestDefinitionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__HealthTestDefinitionClient<$Result.GetResult<Prisma.$HealthTestDefinitionPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first HealthTestDefinition that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthTestDefinitionFindFirstArgs} args - Arguments to find a HealthTestDefinition
     * @example
     * // Get one HealthTestDefinition
     * const healthTestDefinition = await prisma.healthTestDefinition.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends HealthTestDefinitionFindFirstArgs>(args?: SelectSubset<T, HealthTestDefinitionFindFirstArgs<ExtArgs>>): Prisma__HealthTestDefinitionClient<$Result.GetResult<Prisma.$HealthTestDefinitionPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first HealthTestDefinition that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthTestDefinitionFindFirstOrThrowArgs} args - Arguments to find a HealthTestDefinition
     * @example
     * // Get one HealthTestDefinition
     * const healthTestDefinition = await prisma.healthTestDefinition.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends HealthTestDefinitionFindFirstOrThrowArgs>(args?: SelectSubset<T, HealthTestDefinitionFindFirstOrThrowArgs<ExtArgs>>): Prisma__HealthTestDefinitionClient<$Result.GetResult<Prisma.$HealthTestDefinitionPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more HealthTestDefinitions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthTestDefinitionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all HealthTestDefinitions
     * const healthTestDefinitions = await prisma.healthTestDefinition.findMany()
     * 
     * // Get first 10 HealthTestDefinitions
     * const healthTestDefinitions = await prisma.healthTestDefinition.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const healthTestDefinitionWithIdOnly = await prisma.healthTestDefinition.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends HealthTestDefinitionFindManyArgs>(args?: SelectSubset<T, HealthTestDefinitionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HealthTestDefinitionPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a HealthTestDefinition.
     * @param {HealthTestDefinitionCreateArgs} args - Arguments to create a HealthTestDefinition.
     * @example
     * // Create one HealthTestDefinition
     * const HealthTestDefinition = await prisma.healthTestDefinition.create({
     *   data: {
     *     // ... data to create a HealthTestDefinition
     *   }
     * })
     * 
     */
    create<T extends HealthTestDefinitionCreateArgs>(args: SelectSubset<T, HealthTestDefinitionCreateArgs<ExtArgs>>): Prisma__HealthTestDefinitionClient<$Result.GetResult<Prisma.$HealthTestDefinitionPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many HealthTestDefinitions.
     * @param {HealthTestDefinitionCreateManyArgs} args - Arguments to create many HealthTestDefinitions.
     * @example
     * // Create many HealthTestDefinitions
     * const healthTestDefinition = await prisma.healthTestDefinition.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends HealthTestDefinitionCreateManyArgs>(args?: SelectSubset<T, HealthTestDefinitionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many HealthTestDefinitions and returns the data saved in the database.
     * @param {HealthTestDefinitionCreateManyAndReturnArgs} args - Arguments to create many HealthTestDefinitions.
     * @example
     * // Create many HealthTestDefinitions
     * const healthTestDefinition = await prisma.healthTestDefinition.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many HealthTestDefinitions and only return the `id`
     * const healthTestDefinitionWithIdOnly = await prisma.healthTestDefinition.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends HealthTestDefinitionCreateManyAndReturnArgs>(args?: SelectSubset<T, HealthTestDefinitionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HealthTestDefinitionPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a HealthTestDefinition.
     * @param {HealthTestDefinitionDeleteArgs} args - Arguments to delete one HealthTestDefinition.
     * @example
     * // Delete one HealthTestDefinition
     * const HealthTestDefinition = await prisma.healthTestDefinition.delete({
     *   where: {
     *     // ... filter to delete one HealthTestDefinition
     *   }
     * })
     * 
     */
    delete<T extends HealthTestDefinitionDeleteArgs>(args: SelectSubset<T, HealthTestDefinitionDeleteArgs<ExtArgs>>): Prisma__HealthTestDefinitionClient<$Result.GetResult<Prisma.$HealthTestDefinitionPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one HealthTestDefinition.
     * @param {HealthTestDefinitionUpdateArgs} args - Arguments to update one HealthTestDefinition.
     * @example
     * // Update one HealthTestDefinition
     * const healthTestDefinition = await prisma.healthTestDefinition.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends HealthTestDefinitionUpdateArgs>(args: SelectSubset<T, HealthTestDefinitionUpdateArgs<ExtArgs>>): Prisma__HealthTestDefinitionClient<$Result.GetResult<Prisma.$HealthTestDefinitionPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more HealthTestDefinitions.
     * @param {HealthTestDefinitionDeleteManyArgs} args - Arguments to filter HealthTestDefinitions to delete.
     * @example
     * // Delete a few HealthTestDefinitions
     * const { count } = await prisma.healthTestDefinition.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends HealthTestDefinitionDeleteManyArgs>(args?: SelectSubset<T, HealthTestDefinitionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more HealthTestDefinitions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthTestDefinitionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many HealthTestDefinitions
     * const healthTestDefinition = await prisma.healthTestDefinition.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends HealthTestDefinitionUpdateManyArgs>(args: SelectSubset<T, HealthTestDefinitionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one HealthTestDefinition.
     * @param {HealthTestDefinitionUpsertArgs} args - Arguments to update or create a HealthTestDefinition.
     * @example
     * // Update or create a HealthTestDefinition
     * const healthTestDefinition = await prisma.healthTestDefinition.upsert({
     *   create: {
     *     // ... data to create a HealthTestDefinition
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the HealthTestDefinition we want to update
     *   }
     * })
     */
    upsert<T extends HealthTestDefinitionUpsertArgs>(args: SelectSubset<T, HealthTestDefinitionUpsertArgs<ExtArgs>>): Prisma__HealthTestDefinitionClient<$Result.GetResult<Prisma.$HealthTestDefinitionPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of HealthTestDefinitions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthTestDefinitionCountArgs} args - Arguments to filter HealthTestDefinitions to count.
     * @example
     * // Count the number of HealthTestDefinitions
     * const count = await prisma.healthTestDefinition.count({
     *   where: {
     *     // ... the filter for the HealthTestDefinitions we want to count
     *   }
     * })
    **/
    count<T extends HealthTestDefinitionCountArgs>(
      args?: Subset<T, HealthTestDefinitionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], HealthTestDefinitionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a HealthTestDefinition.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthTestDefinitionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends HealthTestDefinitionAggregateArgs>(args: Subset<T, HealthTestDefinitionAggregateArgs>): Prisma.PrismaPromise<GetHealthTestDefinitionAggregateType<T>>

    /**
     * Group by HealthTestDefinition.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthTestDefinitionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends HealthTestDefinitionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: HealthTestDefinitionGroupByArgs['orderBy'] }
        : { orderBy?: HealthTestDefinitionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, HealthTestDefinitionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetHealthTestDefinitionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the HealthTestDefinition model
   */
  readonly fields: HealthTestDefinitionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for HealthTestDefinition.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__HealthTestDefinitionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    results<T extends HealthTestDefinition$resultsArgs<ExtArgs> = {}>(args?: Subset<T, HealthTestDefinition$resultsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HealthTestResultPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the HealthTestDefinition model
   */ 
  interface HealthTestDefinitionFieldRefs {
    readonly id: FieldRef<"HealthTestDefinition", 'String'>
    readonly name: FieldRef<"HealthTestDefinition", 'String'>
    readonly target_url: FieldRef<"HealthTestDefinition", 'String'>
    readonly method: FieldRef<"HealthTestDefinition", 'String'>
    readonly expected_status: FieldRef<"HealthTestDefinition", 'Int'>
    readonly frequency_cron: FieldRef<"HealthTestDefinition", 'String'>
    readonly critical_level: FieldRef<"HealthTestDefinition", 'String'>
    readonly is_active: FieldRef<"HealthTestDefinition", 'Boolean'>
    readonly created_at: FieldRef<"HealthTestDefinition", 'DateTime'>
    readonly updated_at: FieldRef<"HealthTestDefinition", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * HealthTestDefinition findUnique
   */
  export type HealthTestDefinitionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthTestDefinition
     */
    select?: HealthTestDefinitionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthTestDefinitionInclude<ExtArgs> | null
    /**
     * Filter, which HealthTestDefinition to fetch.
     */
    where: HealthTestDefinitionWhereUniqueInput
  }

  /**
   * HealthTestDefinition findUniqueOrThrow
   */
  export type HealthTestDefinitionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthTestDefinition
     */
    select?: HealthTestDefinitionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthTestDefinitionInclude<ExtArgs> | null
    /**
     * Filter, which HealthTestDefinition to fetch.
     */
    where: HealthTestDefinitionWhereUniqueInput
  }

  /**
   * HealthTestDefinition findFirst
   */
  export type HealthTestDefinitionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthTestDefinition
     */
    select?: HealthTestDefinitionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthTestDefinitionInclude<ExtArgs> | null
    /**
     * Filter, which HealthTestDefinition to fetch.
     */
    where?: HealthTestDefinitionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HealthTestDefinitions to fetch.
     */
    orderBy?: HealthTestDefinitionOrderByWithRelationInput | HealthTestDefinitionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for HealthTestDefinitions.
     */
    cursor?: HealthTestDefinitionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HealthTestDefinitions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HealthTestDefinitions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of HealthTestDefinitions.
     */
    distinct?: HealthTestDefinitionScalarFieldEnum | HealthTestDefinitionScalarFieldEnum[]
  }

  /**
   * HealthTestDefinition findFirstOrThrow
   */
  export type HealthTestDefinitionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthTestDefinition
     */
    select?: HealthTestDefinitionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthTestDefinitionInclude<ExtArgs> | null
    /**
     * Filter, which HealthTestDefinition to fetch.
     */
    where?: HealthTestDefinitionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HealthTestDefinitions to fetch.
     */
    orderBy?: HealthTestDefinitionOrderByWithRelationInput | HealthTestDefinitionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for HealthTestDefinitions.
     */
    cursor?: HealthTestDefinitionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HealthTestDefinitions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HealthTestDefinitions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of HealthTestDefinitions.
     */
    distinct?: HealthTestDefinitionScalarFieldEnum | HealthTestDefinitionScalarFieldEnum[]
  }

  /**
   * HealthTestDefinition findMany
   */
  export type HealthTestDefinitionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthTestDefinition
     */
    select?: HealthTestDefinitionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthTestDefinitionInclude<ExtArgs> | null
    /**
     * Filter, which HealthTestDefinitions to fetch.
     */
    where?: HealthTestDefinitionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HealthTestDefinitions to fetch.
     */
    orderBy?: HealthTestDefinitionOrderByWithRelationInput | HealthTestDefinitionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing HealthTestDefinitions.
     */
    cursor?: HealthTestDefinitionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HealthTestDefinitions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HealthTestDefinitions.
     */
    skip?: number
    distinct?: HealthTestDefinitionScalarFieldEnum | HealthTestDefinitionScalarFieldEnum[]
  }

  /**
   * HealthTestDefinition create
   */
  export type HealthTestDefinitionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthTestDefinition
     */
    select?: HealthTestDefinitionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthTestDefinitionInclude<ExtArgs> | null
    /**
     * The data needed to create a HealthTestDefinition.
     */
    data: XOR<HealthTestDefinitionCreateInput, HealthTestDefinitionUncheckedCreateInput>
  }

  /**
   * HealthTestDefinition createMany
   */
  export type HealthTestDefinitionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many HealthTestDefinitions.
     */
    data: HealthTestDefinitionCreateManyInput | HealthTestDefinitionCreateManyInput[]
  }

  /**
   * HealthTestDefinition createManyAndReturn
   */
  export type HealthTestDefinitionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthTestDefinition
     */
    select?: HealthTestDefinitionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many HealthTestDefinitions.
     */
    data: HealthTestDefinitionCreateManyInput | HealthTestDefinitionCreateManyInput[]
  }

  /**
   * HealthTestDefinition update
   */
  export type HealthTestDefinitionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthTestDefinition
     */
    select?: HealthTestDefinitionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthTestDefinitionInclude<ExtArgs> | null
    /**
     * The data needed to update a HealthTestDefinition.
     */
    data: XOR<HealthTestDefinitionUpdateInput, HealthTestDefinitionUncheckedUpdateInput>
    /**
     * Choose, which HealthTestDefinition to update.
     */
    where: HealthTestDefinitionWhereUniqueInput
  }

  /**
   * HealthTestDefinition updateMany
   */
  export type HealthTestDefinitionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update HealthTestDefinitions.
     */
    data: XOR<HealthTestDefinitionUpdateManyMutationInput, HealthTestDefinitionUncheckedUpdateManyInput>
    /**
     * Filter which HealthTestDefinitions to update
     */
    where?: HealthTestDefinitionWhereInput
  }

  /**
   * HealthTestDefinition upsert
   */
  export type HealthTestDefinitionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthTestDefinition
     */
    select?: HealthTestDefinitionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthTestDefinitionInclude<ExtArgs> | null
    /**
     * The filter to search for the HealthTestDefinition to update in case it exists.
     */
    where: HealthTestDefinitionWhereUniqueInput
    /**
     * In case the HealthTestDefinition found by the `where` argument doesn't exist, create a new HealthTestDefinition with this data.
     */
    create: XOR<HealthTestDefinitionCreateInput, HealthTestDefinitionUncheckedCreateInput>
    /**
     * In case the HealthTestDefinition was found with the provided `where` argument, update it with this data.
     */
    update: XOR<HealthTestDefinitionUpdateInput, HealthTestDefinitionUncheckedUpdateInput>
  }

  /**
   * HealthTestDefinition delete
   */
  export type HealthTestDefinitionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthTestDefinition
     */
    select?: HealthTestDefinitionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthTestDefinitionInclude<ExtArgs> | null
    /**
     * Filter which HealthTestDefinition to delete.
     */
    where: HealthTestDefinitionWhereUniqueInput
  }

  /**
   * HealthTestDefinition deleteMany
   */
  export type HealthTestDefinitionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which HealthTestDefinitions to delete
     */
    where?: HealthTestDefinitionWhereInput
  }

  /**
   * HealthTestDefinition.results
   */
  export type HealthTestDefinition$resultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthTestResult
     */
    select?: HealthTestResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthTestResultInclude<ExtArgs> | null
    where?: HealthTestResultWhereInput
    orderBy?: HealthTestResultOrderByWithRelationInput | HealthTestResultOrderByWithRelationInput[]
    cursor?: HealthTestResultWhereUniqueInput
    take?: number
    skip?: number
    distinct?: HealthTestResultScalarFieldEnum | HealthTestResultScalarFieldEnum[]
  }

  /**
   * HealthTestDefinition without action
   */
  export type HealthTestDefinitionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthTestDefinition
     */
    select?: HealthTestDefinitionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthTestDefinitionInclude<ExtArgs> | null
  }


  /**
   * Model HealthTestResult
   */

  export type AggregateHealthTestResult = {
    _count: HealthTestResultCountAggregateOutputType | null
    _avg: HealthTestResultAvgAggregateOutputType | null
    _sum: HealthTestResultSumAggregateOutputType | null
    _min: HealthTestResultMinAggregateOutputType | null
    _max: HealthTestResultMaxAggregateOutputType | null
  }

  export type HealthTestResultAvgAggregateOutputType = {
    latency_ms: number | null
  }

  export type HealthTestResultSumAggregateOutputType = {
    latency_ms: number | null
  }

  export type HealthTestResultMinAggregateOutputType = {
    id: string | null
    test_def_id: string | null
    timestamp: Date | null
    status: string | null
    latency_ms: number | null
    error_message: string | null
    ai_analysis: string | null
    logs: string | null
    run_id: string | null
  }

  export type HealthTestResultMaxAggregateOutputType = {
    id: string | null
    test_def_id: string | null
    timestamp: Date | null
    status: string | null
    latency_ms: number | null
    error_message: string | null
    ai_analysis: string | null
    logs: string | null
    run_id: string | null
  }

  export type HealthTestResultCountAggregateOutputType = {
    id: number
    test_def_id: number
    timestamp: number
    status: number
    latency_ms: number
    error_message: number
    ai_analysis: number
    logs: number
    run_id: number
    _all: number
  }


  export type HealthTestResultAvgAggregateInputType = {
    latency_ms?: true
  }

  export type HealthTestResultSumAggregateInputType = {
    latency_ms?: true
  }

  export type HealthTestResultMinAggregateInputType = {
    id?: true
    test_def_id?: true
    timestamp?: true
    status?: true
    latency_ms?: true
    error_message?: true
    ai_analysis?: true
    logs?: true
    run_id?: true
  }

  export type HealthTestResultMaxAggregateInputType = {
    id?: true
    test_def_id?: true
    timestamp?: true
    status?: true
    latency_ms?: true
    error_message?: true
    ai_analysis?: true
    logs?: true
    run_id?: true
  }

  export type HealthTestResultCountAggregateInputType = {
    id?: true
    test_def_id?: true
    timestamp?: true
    status?: true
    latency_ms?: true
    error_message?: true
    ai_analysis?: true
    logs?: true
    run_id?: true
    _all?: true
  }

  export type HealthTestResultAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which HealthTestResult to aggregate.
     */
    where?: HealthTestResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HealthTestResults to fetch.
     */
    orderBy?: HealthTestResultOrderByWithRelationInput | HealthTestResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: HealthTestResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HealthTestResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HealthTestResults.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned HealthTestResults
    **/
    _count?: true | HealthTestResultCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: HealthTestResultAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: HealthTestResultSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: HealthTestResultMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: HealthTestResultMaxAggregateInputType
  }

  export type GetHealthTestResultAggregateType<T extends HealthTestResultAggregateArgs> = {
        [P in keyof T & keyof AggregateHealthTestResult]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateHealthTestResult[P]>
      : GetScalarType<T[P], AggregateHealthTestResult[P]>
  }




  export type HealthTestResultGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: HealthTestResultWhereInput
    orderBy?: HealthTestResultOrderByWithAggregationInput | HealthTestResultOrderByWithAggregationInput[]
    by: HealthTestResultScalarFieldEnum[] | HealthTestResultScalarFieldEnum
    having?: HealthTestResultScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: HealthTestResultCountAggregateInputType | true
    _avg?: HealthTestResultAvgAggregateInputType
    _sum?: HealthTestResultSumAggregateInputType
    _min?: HealthTestResultMinAggregateInputType
    _max?: HealthTestResultMaxAggregateInputType
  }

  export type HealthTestResultGroupByOutputType = {
    id: string
    test_def_id: string | null
    timestamp: Date
    status: string
    latency_ms: number
    error_message: string | null
    ai_analysis: string | null
    logs: string | null
    run_id: string | null
    _count: HealthTestResultCountAggregateOutputType | null
    _avg: HealthTestResultAvgAggregateOutputType | null
    _sum: HealthTestResultSumAggregateOutputType | null
    _min: HealthTestResultMinAggregateOutputType | null
    _max: HealthTestResultMaxAggregateOutputType | null
  }

  type GetHealthTestResultGroupByPayload<T extends HealthTestResultGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<HealthTestResultGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof HealthTestResultGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], HealthTestResultGroupByOutputType[P]>
            : GetScalarType<T[P], HealthTestResultGroupByOutputType[P]>
        }
      >
    >


  export type HealthTestResultSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    test_def_id?: boolean
    timestamp?: boolean
    status?: boolean
    latency_ms?: boolean
    error_message?: boolean
    ai_analysis?: boolean
    logs?: boolean
    run_id?: boolean
    test_def?: boolean | HealthTestResult$test_defArgs<ExtArgs>
    run?: boolean | HealthTestResult$runArgs<ExtArgs>
  }, ExtArgs["result"]["healthTestResult"]>

  export type HealthTestResultSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    test_def_id?: boolean
    timestamp?: boolean
    status?: boolean
    latency_ms?: boolean
    error_message?: boolean
    ai_analysis?: boolean
    logs?: boolean
    run_id?: boolean
    test_def?: boolean | HealthTestResult$test_defArgs<ExtArgs>
    run?: boolean | HealthTestResult$runArgs<ExtArgs>
  }, ExtArgs["result"]["healthTestResult"]>

  export type HealthTestResultSelectScalar = {
    id?: boolean
    test_def_id?: boolean
    timestamp?: boolean
    status?: boolean
    latency_ms?: boolean
    error_message?: boolean
    ai_analysis?: boolean
    logs?: boolean
    run_id?: boolean
  }

  export type HealthTestResultInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    test_def?: boolean | HealthTestResult$test_defArgs<ExtArgs>
    run?: boolean | HealthTestResult$runArgs<ExtArgs>
  }
  export type HealthTestResultIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    test_def?: boolean | HealthTestResult$test_defArgs<ExtArgs>
    run?: boolean | HealthTestResult$runArgs<ExtArgs>
  }

  export type $HealthTestResultPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "HealthTestResult"
    objects: {
      test_def: Prisma.$HealthTestDefinitionPayload<ExtArgs> | null
      run: Prisma.$HealthCheckRunPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      test_def_id: string | null
      timestamp: Date
      status: string
      latency_ms: number
      error_message: string | null
      ai_analysis: string | null
      logs: string | null
      run_id: string | null
    }, ExtArgs["result"]["healthTestResult"]>
    composites: {}
  }

  type HealthTestResultGetPayload<S extends boolean | null | undefined | HealthTestResultDefaultArgs> = $Result.GetResult<Prisma.$HealthTestResultPayload, S>

  type HealthTestResultCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<HealthTestResultFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: HealthTestResultCountAggregateInputType | true
    }

  export interface HealthTestResultDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['HealthTestResult'], meta: { name: 'HealthTestResult' } }
    /**
     * Find zero or one HealthTestResult that matches the filter.
     * @param {HealthTestResultFindUniqueArgs} args - Arguments to find a HealthTestResult
     * @example
     * // Get one HealthTestResult
     * const healthTestResult = await prisma.healthTestResult.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends HealthTestResultFindUniqueArgs>(args: SelectSubset<T, HealthTestResultFindUniqueArgs<ExtArgs>>): Prisma__HealthTestResultClient<$Result.GetResult<Prisma.$HealthTestResultPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one HealthTestResult that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {HealthTestResultFindUniqueOrThrowArgs} args - Arguments to find a HealthTestResult
     * @example
     * // Get one HealthTestResult
     * const healthTestResult = await prisma.healthTestResult.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends HealthTestResultFindUniqueOrThrowArgs>(args: SelectSubset<T, HealthTestResultFindUniqueOrThrowArgs<ExtArgs>>): Prisma__HealthTestResultClient<$Result.GetResult<Prisma.$HealthTestResultPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first HealthTestResult that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthTestResultFindFirstArgs} args - Arguments to find a HealthTestResult
     * @example
     * // Get one HealthTestResult
     * const healthTestResult = await prisma.healthTestResult.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends HealthTestResultFindFirstArgs>(args?: SelectSubset<T, HealthTestResultFindFirstArgs<ExtArgs>>): Prisma__HealthTestResultClient<$Result.GetResult<Prisma.$HealthTestResultPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first HealthTestResult that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthTestResultFindFirstOrThrowArgs} args - Arguments to find a HealthTestResult
     * @example
     * // Get one HealthTestResult
     * const healthTestResult = await prisma.healthTestResult.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends HealthTestResultFindFirstOrThrowArgs>(args?: SelectSubset<T, HealthTestResultFindFirstOrThrowArgs<ExtArgs>>): Prisma__HealthTestResultClient<$Result.GetResult<Prisma.$HealthTestResultPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more HealthTestResults that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthTestResultFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all HealthTestResults
     * const healthTestResults = await prisma.healthTestResult.findMany()
     * 
     * // Get first 10 HealthTestResults
     * const healthTestResults = await prisma.healthTestResult.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const healthTestResultWithIdOnly = await prisma.healthTestResult.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends HealthTestResultFindManyArgs>(args?: SelectSubset<T, HealthTestResultFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HealthTestResultPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a HealthTestResult.
     * @param {HealthTestResultCreateArgs} args - Arguments to create a HealthTestResult.
     * @example
     * // Create one HealthTestResult
     * const HealthTestResult = await prisma.healthTestResult.create({
     *   data: {
     *     // ... data to create a HealthTestResult
     *   }
     * })
     * 
     */
    create<T extends HealthTestResultCreateArgs>(args: SelectSubset<T, HealthTestResultCreateArgs<ExtArgs>>): Prisma__HealthTestResultClient<$Result.GetResult<Prisma.$HealthTestResultPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many HealthTestResults.
     * @param {HealthTestResultCreateManyArgs} args - Arguments to create many HealthTestResults.
     * @example
     * // Create many HealthTestResults
     * const healthTestResult = await prisma.healthTestResult.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends HealthTestResultCreateManyArgs>(args?: SelectSubset<T, HealthTestResultCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many HealthTestResults and returns the data saved in the database.
     * @param {HealthTestResultCreateManyAndReturnArgs} args - Arguments to create many HealthTestResults.
     * @example
     * // Create many HealthTestResults
     * const healthTestResult = await prisma.healthTestResult.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many HealthTestResults and only return the `id`
     * const healthTestResultWithIdOnly = await prisma.healthTestResult.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends HealthTestResultCreateManyAndReturnArgs>(args?: SelectSubset<T, HealthTestResultCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HealthTestResultPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a HealthTestResult.
     * @param {HealthTestResultDeleteArgs} args - Arguments to delete one HealthTestResult.
     * @example
     * // Delete one HealthTestResult
     * const HealthTestResult = await prisma.healthTestResult.delete({
     *   where: {
     *     // ... filter to delete one HealthTestResult
     *   }
     * })
     * 
     */
    delete<T extends HealthTestResultDeleteArgs>(args: SelectSubset<T, HealthTestResultDeleteArgs<ExtArgs>>): Prisma__HealthTestResultClient<$Result.GetResult<Prisma.$HealthTestResultPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one HealthTestResult.
     * @param {HealthTestResultUpdateArgs} args - Arguments to update one HealthTestResult.
     * @example
     * // Update one HealthTestResult
     * const healthTestResult = await prisma.healthTestResult.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends HealthTestResultUpdateArgs>(args: SelectSubset<T, HealthTestResultUpdateArgs<ExtArgs>>): Prisma__HealthTestResultClient<$Result.GetResult<Prisma.$HealthTestResultPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more HealthTestResults.
     * @param {HealthTestResultDeleteManyArgs} args - Arguments to filter HealthTestResults to delete.
     * @example
     * // Delete a few HealthTestResults
     * const { count } = await prisma.healthTestResult.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends HealthTestResultDeleteManyArgs>(args?: SelectSubset<T, HealthTestResultDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more HealthTestResults.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthTestResultUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many HealthTestResults
     * const healthTestResult = await prisma.healthTestResult.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends HealthTestResultUpdateManyArgs>(args: SelectSubset<T, HealthTestResultUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one HealthTestResult.
     * @param {HealthTestResultUpsertArgs} args - Arguments to update or create a HealthTestResult.
     * @example
     * // Update or create a HealthTestResult
     * const healthTestResult = await prisma.healthTestResult.upsert({
     *   create: {
     *     // ... data to create a HealthTestResult
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the HealthTestResult we want to update
     *   }
     * })
     */
    upsert<T extends HealthTestResultUpsertArgs>(args: SelectSubset<T, HealthTestResultUpsertArgs<ExtArgs>>): Prisma__HealthTestResultClient<$Result.GetResult<Prisma.$HealthTestResultPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of HealthTestResults.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthTestResultCountArgs} args - Arguments to filter HealthTestResults to count.
     * @example
     * // Count the number of HealthTestResults
     * const count = await prisma.healthTestResult.count({
     *   where: {
     *     // ... the filter for the HealthTestResults we want to count
     *   }
     * })
    **/
    count<T extends HealthTestResultCountArgs>(
      args?: Subset<T, HealthTestResultCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], HealthTestResultCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a HealthTestResult.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthTestResultAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends HealthTestResultAggregateArgs>(args: Subset<T, HealthTestResultAggregateArgs>): Prisma.PrismaPromise<GetHealthTestResultAggregateType<T>>

    /**
     * Group by HealthTestResult.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthTestResultGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends HealthTestResultGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: HealthTestResultGroupByArgs['orderBy'] }
        : { orderBy?: HealthTestResultGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, HealthTestResultGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetHealthTestResultGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the HealthTestResult model
   */
  readonly fields: HealthTestResultFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for HealthTestResult.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__HealthTestResultClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    test_def<T extends HealthTestResult$test_defArgs<ExtArgs> = {}>(args?: Subset<T, HealthTestResult$test_defArgs<ExtArgs>>): Prisma__HealthTestDefinitionClient<$Result.GetResult<Prisma.$HealthTestDefinitionPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    run<T extends HealthTestResult$runArgs<ExtArgs> = {}>(args?: Subset<T, HealthTestResult$runArgs<ExtArgs>>): Prisma__HealthCheckRunClient<$Result.GetResult<Prisma.$HealthCheckRunPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the HealthTestResult model
   */ 
  interface HealthTestResultFieldRefs {
    readonly id: FieldRef<"HealthTestResult", 'String'>
    readonly test_def_id: FieldRef<"HealthTestResult", 'String'>
    readonly timestamp: FieldRef<"HealthTestResult", 'DateTime'>
    readonly status: FieldRef<"HealthTestResult", 'String'>
    readonly latency_ms: FieldRef<"HealthTestResult", 'Int'>
    readonly error_message: FieldRef<"HealthTestResult", 'String'>
    readonly ai_analysis: FieldRef<"HealthTestResult", 'String'>
    readonly logs: FieldRef<"HealthTestResult", 'String'>
    readonly run_id: FieldRef<"HealthTestResult", 'String'>
  }
    

  // Custom InputTypes
  /**
   * HealthTestResult findUnique
   */
  export type HealthTestResultFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthTestResult
     */
    select?: HealthTestResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthTestResultInclude<ExtArgs> | null
    /**
     * Filter, which HealthTestResult to fetch.
     */
    where: HealthTestResultWhereUniqueInput
  }

  /**
   * HealthTestResult findUniqueOrThrow
   */
  export type HealthTestResultFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthTestResult
     */
    select?: HealthTestResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthTestResultInclude<ExtArgs> | null
    /**
     * Filter, which HealthTestResult to fetch.
     */
    where: HealthTestResultWhereUniqueInput
  }

  /**
   * HealthTestResult findFirst
   */
  export type HealthTestResultFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthTestResult
     */
    select?: HealthTestResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthTestResultInclude<ExtArgs> | null
    /**
     * Filter, which HealthTestResult to fetch.
     */
    where?: HealthTestResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HealthTestResults to fetch.
     */
    orderBy?: HealthTestResultOrderByWithRelationInput | HealthTestResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for HealthTestResults.
     */
    cursor?: HealthTestResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HealthTestResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HealthTestResults.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of HealthTestResults.
     */
    distinct?: HealthTestResultScalarFieldEnum | HealthTestResultScalarFieldEnum[]
  }

  /**
   * HealthTestResult findFirstOrThrow
   */
  export type HealthTestResultFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthTestResult
     */
    select?: HealthTestResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthTestResultInclude<ExtArgs> | null
    /**
     * Filter, which HealthTestResult to fetch.
     */
    where?: HealthTestResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HealthTestResults to fetch.
     */
    orderBy?: HealthTestResultOrderByWithRelationInput | HealthTestResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for HealthTestResults.
     */
    cursor?: HealthTestResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HealthTestResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HealthTestResults.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of HealthTestResults.
     */
    distinct?: HealthTestResultScalarFieldEnum | HealthTestResultScalarFieldEnum[]
  }

  /**
   * HealthTestResult findMany
   */
  export type HealthTestResultFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthTestResult
     */
    select?: HealthTestResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthTestResultInclude<ExtArgs> | null
    /**
     * Filter, which HealthTestResults to fetch.
     */
    where?: HealthTestResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HealthTestResults to fetch.
     */
    orderBy?: HealthTestResultOrderByWithRelationInput | HealthTestResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing HealthTestResults.
     */
    cursor?: HealthTestResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HealthTestResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HealthTestResults.
     */
    skip?: number
    distinct?: HealthTestResultScalarFieldEnum | HealthTestResultScalarFieldEnum[]
  }

  /**
   * HealthTestResult create
   */
  export type HealthTestResultCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthTestResult
     */
    select?: HealthTestResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthTestResultInclude<ExtArgs> | null
    /**
     * The data needed to create a HealthTestResult.
     */
    data: XOR<HealthTestResultCreateInput, HealthTestResultUncheckedCreateInput>
  }

  /**
   * HealthTestResult createMany
   */
  export type HealthTestResultCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many HealthTestResults.
     */
    data: HealthTestResultCreateManyInput | HealthTestResultCreateManyInput[]
  }

  /**
   * HealthTestResult createManyAndReturn
   */
  export type HealthTestResultCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthTestResult
     */
    select?: HealthTestResultSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many HealthTestResults.
     */
    data: HealthTestResultCreateManyInput | HealthTestResultCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthTestResultIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * HealthTestResult update
   */
  export type HealthTestResultUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthTestResult
     */
    select?: HealthTestResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthTestResultInclude<ExtArgs> | null
    /**
     * The data needed to update a HealthTestResult.
     */
    data: XOR<HealthTestResultUpdateInput, HealthTestResultUncheckedUpdateInput>
    /**
     * Choose, which HealthTestResult to update.
     */
    where: HealthTestResultWhereUniqueInput
  }

  /**
   * HealthTestResult updateMany
   */
  export type HealthTestResultUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update HealthTestResults.
     */
    data: XOR<HealthTestResultUpdateManyMutationInput, HealthTestResultUncheckedUpdateManyInput>
    /**
     * Filter which HealthTestResults to update
     */
    where?: HealthTestResultWhereInput
  }

  /**
   * HealthTestResult upsert
   */
  export type HealthTestResultUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthTestResult
     */
    select?: HealthTestResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthTestResultInclude<ExtArgs> | null
    /**
     * The filter to search for the HealthTestResult to update in case it exists.
     */
    where: HealthTestResultWhereUniqueInput
    /**
     * In case the HealthTestResult found by the `where` argument doesn't exist, create a new HealthTestResult with this data.
     */
    create: XOR<HealthTestResultCreateInput, HealthTestResultUncheckedCreateInput>
    /**
     * In case the HealthTestResult was found with the provided `where` argument, update it with this data.
     */
    update: XOR<HealthTestResultUpdateInput, HealthTestResultUncheckedUpdateInput>
  }

  /**
   * HealthTestResult delete
   */
  export type HealthTestResultDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthTestResult
     */
    select?: HealthTestResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthTestResultInclude<ExtArgs> | null
    /**
     * Filter which HealthTestResult to delete.
     */
    where: HealthTestResultWhereUniqueInput
  }

  /**
   * HealthTestResult deleteMany
   */
  export type HealthTestResultDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which HealthTestResults to delete
     */
    where?: HealthTestResultWhereInput
  }

  /**
   * HealthTestResult.test_def
   */
  export type HealthTestResult$test_defArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthTestDefinition
     */
    select?: HealthTestDefinitionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthTestDefinitionInclude<ExtArgs> | null
    where?: HealthTestDefinitionWhereInput
  }

  /**
   * HealthTestResult.run
   */
  export type HealthTestResult$runArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthCheckRun
     */
    select?: HealthCheckRunSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthCheckRunInclude<ExtArgs> | null
    where?: HealthCheckRunWhereInput
  }

  /**
   * HealthTestResult without action
   */
  export type HealthTestResultDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthTestResult
     */
    select?: HealthTestResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthTestResultInclude<ExtArgs> | null
  }


  /**
   * Model HealthIncident
   */

  export type AggregateHealthIncident = {
    _count: HealthIncidentCountAggregateOutputType | null
    _min: HealthIncidentMinAggregateOutputType | null
    _max: HealthIncidentMaxAggregateOutputType | null
  }

  export type HealthIncidentMinAggregateOutputType = {
    id: string | null
    test_def_id: string | null
    status: string | null
    severity: string | null
    started_at: Date | null
    resolved_at: Date | null
    summary: string | null
  }

  export type HealthIncidentMaxAggregateOutputType = {
    id: string | null
    test_def_id: string | null
    status: string | null
    severity: string | null
    started_at: Date | null
    resolved_at: Date | null
    summary: string | null
  }

  export type HealthIncidentCountAggregateOutputType = {
    id: number
    test_def_id: number
    status: number
    severity: number
    started_at: number
    resolved_at: number
    summary: number
    _all: number
  }


  export type HealthIncidentMinAggregateInputType = {
    id?: true
    test_def_id?: true
    status?: true
    severity?: true
    started_at?: true
    resolved_at?: true
    summary?: true
  }

  export type HealthIncidentMaxAggregateInputType = {
    id?: true
    test_def_id?: true
    status?: true
    severity?: true
    started_at?: true
    resolved_at?: true
    summary?: true
  }

  export type HealthIncidentCountAggregateInputType = {
    id?: true
    test_def_id?: true
    status?: true
    severity?: true
    started_at?: true
    resolved_at?: true
    summary?: true
    _all?: true
  }

  export type HealthIncidentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which HealthIncident to aggregate.
     */
    where?: HealthIncidentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HealthIncidents to fetch.
     */
    orderBy?: HealthIncidentOrderByWithRelationInput | HealthIncidentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: HealthIncidentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HealthIncidents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HealthIncidents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned HealthIncidents
    **/
    _count?: true | HealthIncidentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: HealthIncidentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: HealthIncidentMaxAggregateInputType
  }

  export type GetHealthIncidentAggregateType<T extends HealthIncidentAggregateArgs> = {
        [P in keyof T & keyof AggregateHealthIncident]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateHealthIncident[P]>
      : GetScalarType<T[P], AggregateHealthIncident[P]>
  }




  export type HealthIncidentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: HealthIncidentWhereInput
    orderBy?: HealthIncidentOrderByWithAggregationInput | HealthIncidentOrderByWithAggregationInput[]
    by: HealthIncidentScalarFieldEnum[] | HealthIncidentScalarFieldEnum
    having?: HealthIncidentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: HealthIncidentCountAggregateInputType | true
    _min?: HealthIncidentMinAggregateInputType
    _max?: HealthIncidentMaxAggregateInputType
  }

  export type HealthIncidentGroupByOutputType = {
    id: string
    test_def_id: string
    status: string
    severity: string
    started_at: Date
    resolved_at: Date | null
    summary: string | null
    _count: HealthIncidentCountAggregateOutputType | null
    _min: HealthIncidentMinAggregateOutputType | null
    _max: HealthIncidentMaxAggregateOutputType | null
  }

  type GetHealthIncidentGroupByPayload<T extends HealthIncidentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<HealthIncidentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof HealthIncidentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], HealthIncidentGroupByOutputType[P]>
            : GetScalarType<T[P], HealthIncidentGroupByOutputType[P]>
        }
      >
    >


  export type HealthIncidentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    test_def_id?: boolean
    status?: boolean
    severity?: boolean
    started_at?: boolean
    resolved_at?: boolean
    summary?: boolean
  }, ExtArgs["result"]["healthIncident"]>

  export type HealthIncidentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    test_def_id?: boolean
    status?: boolean
    severity?: boolean
    started_at?: boolean
    resolved_at?: boolean
    summary?: boolean
  }, ExtArgs["result"]["healthIncident"]>

  export type HealthIncidentSelectScalar = {
    id?: boolean
    test_def_id?: boolean
    status?: boolean
    severity?: boolean
    started_at?: boolean
    resolved_at?: boolean
    summary?: boolean
  }


  export type $HealthIncidentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "HealthIncident"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      test_def_id: string
      status: string
      severity: string
      started_at: Date
      resolved_at: Date | null
      summary: string | null
    }, ExtArgs["result"]["healthIncident"]>
    composites: {}
  }

  type HealthIncidentGetPayload<S extends boolean | null | undefined | HealthIncidentDefaultArgs> = $Result.GetResult<Prisma.$HealthIncidentPayload, S>

  type HealthIncidentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<HealthIncidentFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: HealthIncidentCountAggregateInputType | true
    }

  export interface HealthIncidentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['HealthIncident'], meta: { name: 'HealthIncident' } }
    /**
     * Find zero or one HealthIncident that matches the filter.
     * @param {HealthIncidentFindUniqueArgs} args - Arguments to find a HealthIncident
     * @example
     * // Get one HealthIncident
     * const healthIncident = await prisma.healthIncident.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends HealthIncidentFindUniqueArgs>(args: SelectSubset<T, HealthIncidentFindUniqueArgs<ExtArgs>>): Prisma__HealthIncidentClient<$Result.GetResult<Prisma.$HealthIncidentPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one HealthIncident that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {HealthIncidentFindUniqueOrThrowArgs} args - Arguments to find a HealthIncident
     * @example
     * // Get one HealthIncident
     * const healthIncident = await prisma.healthIncident.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends HealthIncidentFindUniqueOrThrowArgs>(args: SelectSubset<T, HealthIncidentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__HealthIncidentClient<$Result.GetResult<Prisma.$HealthIncidentPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first HealthIncident that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthIncidentFindFirstArgs} args - Arguments to find a HealthIncident
     * @example
     * // Get one HealthIncident
     * const healthIncident = await prisma.healthIncident.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends HealthIncidentFindFirstArgs>(args?: SelectSubset<T, HealthIncidentFindFirstArgs<ExtArgs>>): Prisma__HealthIncidentClient<$Result.GetResult<Prisma.$HealthIncidentPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first HealthIncident that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthIncidentFindFirstOrThrowArgs} args - Arguments to find a HealthIncident
     * @example
     * // Get one HealthIncident
     * const healthIncident = await prisma.healthIncident.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends HealthIncidentFindFirstOrThrowArgs>(args?: SelectSubset<T, HealthIncidentFindFirstOrThrowArgs<ExtArgs>>): Prisma__HealthIncidentClient<$Result.GetResult<Prisma.$HealthIncidentPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more HealthIncidents that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthIncidentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all HealthIncidents
     * const healthIncidents = await prisma.healthIncident.findMany()
     * 
     * // Get first 10 HealthIncidents
     * const healthIncidents = await prisma.healthIncident.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const healthIncidentWithIdOnly = await prisma.healthIncident.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends HealthIncidentFindManyArgs>(args?: SelectSubset<T, HealthIncidentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HealthIncidentPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a HealthIncident.
     * @param {HealthIncidentCreateArgs} args - Arguments to create a HealthIncident.
     * @example
     * // Create one HealthIncident
     * const HealthIncident = await prisma.healthIncident.create({
     *   data: {
     *     // ... data to create a HealthIncident
     *   }
     * })
     * 
     */
    create<T extends HealthIncidentCreateArgs>(args: SelectSubset<T, HealthIncidentCreateArgs<ExtArgs>>): Prisma__HealthIncidentClient<$Result.GetResult<Prisma.$HealthIncidentPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many HealthIncidents.
     * @param {HealthIncidentCreateManyArgs} args - Arguments to create many HealthIncidents.
     * @example
     * // Create many HealthIncidents
     * const healthIncident = await prisma.healthIncident.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends HealthIncidentCreateManyArgs>(args?: SelectSubset<T, HealthIncidentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many HealthIncidents and returns the data saved in the database.
     * @param {HealthIncidentCreateManyAndReturnArgs} args - Arguments to create many HealthIncidents.
     * @example
     * // Create many HealthIncidents
     * const healthIncident = await prisma.healthIncident.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many HealthIncidents and only return the `id`
     * const healthIncidentWithIdOnly = await prisma.healthIncident.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends HealthIncidentCreateManyAndReturnArgs>(args?: SelectSubset<T, HealthIncidentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HealthIncidentPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a HealthIncident.
     * @param {HealthIncidentDeleteArgs} args - Arguments to delete one HealthIncident.
     * @example
     * // Delete one HealthIncident
     * const HealthIncident = await prisma.healthIncident.delete({
     *   where: {
     *     // ... filter to delete one HealthIncident
     *   }
     * })
     * 
     */
    delete<T extends HealthIncidentDeleteArgs>(args: SelectSubset<T, HealthIncidentDeleteArgs<ExtArgs>>): Prisma__HealthIncidentClient<$Result.GetResult<Prisma.$HealthIncidentPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one HealthIncident.
     * @param {HealthIncidentUpdateArgs} args - Arguments to update one HealthIncident.
     * @example
     * // Update one HealthIncident
     * const healthIncident = await prisma.healthIncident.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends HealthIncidentUpdateArgs>(args: SelectSubset<T, HealthIncidentUpdateArgs<ExtArgs>>): Prisma__HealthIncidentClient<$Result.GetResult<Prisma.$HealthIncidentPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more HealthIncidents.
     * @param {HealthIncidentDeleteManyArgs} args - Arguments to filter HealthIncidents to delete.
     * @example
     * // Delete a few HealthIncidents
     * const { count } = await prisma.healthIncident.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends HealthIncidentDeleteManyArgs>(args?: SelectSubset<T, HealthIncidentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more HealthIncidents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthIncidentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many HealthIncidents
     * const healthIncident = await prisma.healthIncident.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends HealthIncidentUpdateManyArgs>(args: SelectSubset<T, HealthIncidentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one HealthIncident.
     * @param {HealthIncidentUpsertArgs} args - Arguments to update or create a HealthIncident.
     * @example
     * // Update or create a HealthIncident
     * const healthIncident = await prisma.healthIncident.upsert({
     *   create: {
     *     // ... data to create a HealthIncident
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the HealthIncident we want to update
     *   }
     * })
     */
    upsert<T extends HealthIncidentUpsertArgs>(args: SelectSubset<T, HealthIncidentUpsertArgs<ExtArgs>>): Prisma__HealthIncidentClient<$Result.GetResult<Prisma.$HealthIncidentPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of HealthIncidents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthIncidentCountArgs} args - Arguments to filter HealthIncidents to count.
     * @example
     * // Count the number of HealthIncidents
     * const count = await prisma.healthIncident.count({
     *   where: {
     *     // ... the filter for the HealthIncidents we want to count
     *   }
     * })
    **/
    count<T extends HealthIncidentCountArgs>(
      args?: Subset<T, HealthIncidentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], HealthIncidentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a HealthIncident.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthIncidentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends HealthIncidentAggregateArgs>(args: Subset<T, HealthIncidentAggregateArgs>): Prisma.PrismaPromise<GetHealthIncidentAggregateType<T>>

    /**
     * Group by HealthIncident.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthIncidentGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends HealthIncidentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: HealthIncidentGroupByArgs['orderBy'] }
        : { orderBy?: HealthIncidentGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, HealthIncidentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetHealthIncidentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the HealthIncident model
   */
  readonly fields: HealthIncidentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for HealthIncident.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__HealthIncidentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the HealthIncident model
   */ 
  interface HealthIncidentFieldRefs {
    readonly id: FieldRef<"HealthIncident", 'String'>
    readonly test_def_id: FieldRef<"HealthIncident", 'String'>
    readonly status: FieldRef<"HealthIncident", 'String'>
    readonly severity: FieldRef<"HealthIncident", 'String'>
    readonly started_at: FieldRef<"HealthIncident", 'DateTime'>
    readonly resolved_at: FieldRef<"HealthIncident", 'DateTime'>
    readonly summary: FieldRef<"HealthIncident", 'String'>
  }
    

  // Custom InputTypes
  /**
   * HealthIncident findUnique
   */
  export type HealthIncidentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthIncident
     */
    select?: HealthIncidentSelect<ExtArgs> | null
    /**
     * Filter, which HealthIncident to fetch.
     */
    where: HealthIncidentWhereUniqueInput
  }

  /**
   * HealthIncident findUniqueOrThrow
   */
  export type HealthIncidentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthIncident
     */
    select?: HealthIncidentSelect<ExtArgs> | null
    /**
     * Filter, which HealthIncident to fetch.
     */
    where: HealthIncidentWhereUniqueInput
  }

  /**
   * HealthIncident findFirst
   */
  export type HealthIncidentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthIncident
     */
    select?: HealthIncidentSelect<ExtArgs> | null
    /**
     * Filter, which HealthIncident to fetch.
     */
    where?: HealthIncidentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HealthIncidents to fetch.
     */
    orderBy?: HealthIncidentOrderByWithRelationInput | HealthIncidentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for HealthIncidents.
     */
    cursor?: HealthIncidentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HealthIncidents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HealthIncidents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of HealthIncidents.
     */
    distinct?: HealthIncidentScalarFieldEnum | HealthIncidentScalarFieldEnum[]
  }

  /**
   * HealthIncident findFirstOrThrow
   */
  export type HealthIncidentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthIncident
     */
    select?: HealthIncidentSelect<ExtArgs> | null
    /**
     * Filter, which HealthIncident to fetch.
     */
    where?: HealthIncidentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HealthIncidents to fetch.
     */
    orderBy?: HealthIncidentOrderByWithRelationInput | HealthIncidentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for HealthIncidents.
     */
    cursor?: HealthIncidentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HealthIncidents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HealthIncidents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of HealthIncidents.
     */
    distinct?: HealthIncidentScalarFieldEnum | HealthIncidentScalarFieldEnum[]
  }

  /**
   * HealthIncident findMany
   */
  export type HealthIncidentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthIncident
     */
    select?: HealthIncidentSelect<ExtArgs> | null
    /**
     * Filter, which HealthIncidents to fetch.
     */
    where?: HealthIncidentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HealthIncidents to fetch.
     */
    orderBy?: HealthIncidentOrderByWithRelationInput | HealthIncidentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing HealthIncidents.
     */
    cursor?: HealthIncidentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HealthIncidents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HealthIncidents.
     */
    skip?: number
    distinct?: HealthIncidentScalarFieldEnum | HealthIncidentScalarFieldEnum[]
  }

  /**
   * HealthIncident create
   */
  export type HealthIncidentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthIncident
     */
    select?: HealthIncidentSelect<ExtArgs> | null
    /**
     * The data needed to create a HealthIncident.
     */
    data: XOR<HealthIncidentCreateInput, HealthIncidentUncheckedCreateInput>
  }

  /**
   * HealthIncident createMany
   */
  export type HealthIncidentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many HealthIncidents.
     */
    data: HealthIncidentCreateManyInput | HealthIncidentCreateManyInput[]
  }

  /**
   * HealthIncident createManyAndReturn
   */
  export type HealthIncidentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthIncident
     */
    select?: HealthIncidentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many HealthIncidents.
     */
    data: HealthIncidentCreateManyInput | HealthIncidentCreateManyInput[]
  }

  /**
   * HealthIncident update
   */
  export type HealthIncidentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthIncident
     */
    select?: HealthIncidentSelect<ExtArgs> | null
    /**
     * The data needed to update a HealthIncident.
     */
    data: XOR<HealthIncidentUpdateInput, HealthIncidentUncheckedUpdateInput>
    /**
     * Choose, which HealthIncident to update.
     */
    where: HealthIncidentWhereUniqueInput
  }

  /**
   * HealthIncident updateMany
   */
  export type HealthIncidentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update HealthIncidents.
     */
    data: XOR<HealthIncidentUpdateManyMutationInput, HealthIncidentUncheckedUpdateManyInput>
    /**
     * Filter which HealthIncidents to update
     */
    where?: HealthIncidentWhereInput
  }

  /**
   * HealthIncident upsert
   */
  export type HealthIncidentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthIncident
     */
    select?: HealthIncidentSelect<ExtArgs> | null
    /**
     * The filter to search for the HealthIncident to update in case it exists.
     */
    where: HealthIncidentWhereUniqueInput
    /**
     * In case the HealthIncident found by the `where` argument doesn't exist, create a new HealthIncident with this data.
     */
    create: XOR<HealthIncidentCreateInput, HealthIncidentUncheckedCreateInput>
    /**
     * In case the HealthIncident was found with the provided `where` argument, update it with this data.
     */
    update: XOR<HealthIncidentUpdateInput, HealthIncidentUncheckedUpdateInput>
  }

  /**
   * HealthIncident delete
   */
  export type HealthIncidentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthIncident
     */
    select?: HealthIncidentSelect<ExtArgs> | null
    /**
     * Filter which HealthIncident to delete.
     */
    where: HealthIncidentWhereUniqueInput
  }

  /**
   * HealthIncident deleteMany
   */
  export type HealthIncidentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which HealthIncidents to delete
     */
    where?: HealthIncidentWhereInput
  }

  /**
   * HealthIncident without action
   */
  export type HealthIncidentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthIncident
     */
    select?: HealthIncidentSelect<ExtArgs> | null
  }


  /**
   * Model HealthCheckRun
   */

  export type AggregateHealthCheckRun = {
    _count: HealthCheckRunCountAggregateOutputType | null
    _avg: HealthCheckRunAvgAggregateOutputType | null
    _sum: HealthCheckRunSumAggregateOutputType | null
    _min: HealthCheckRunMinAggregateOutputType | null
    _max: HealthCheckRunMaxAggregateOutputType | null
  }

  export type HealthCheckRunAvgAggregateOutputType = {
    duration_ms: number | null
  }

  export type HealthCheckRunSumAggregateOutputType = {
    duration_ms: number | null
  }

  export type HealthCheckRunMinAggregateOutputType = {
    id: string | null
    timestamp: Date | null
    trigger_type: string | null
    overall_status: string | null
    duration_ms: number | null
    meta: string | null
  }

  export type HealthCheckRunMaxAggregateOutputType = {
    id: string | null
    timestamp: Date | null
    trigger_type: string | null
    overall_status: string | null
    duration_ms: number | null
    meta: string | null
  }

  export type HealthCheckRunCountAggregateOutputType = {
    id: number
    timestamp: number
    trigger_type: number
    overall_status: number
    duration_ms: number
    meta: number
    _all: number
  }


  export type HealthCheckRunAvgAggregateInputType = {
    duration_ms?: true
  }

  export type HealthCheckRunSumAggregateInputType = {
    duration_ms?: true
  }

  export type HealthCheckRunMinAggregateInputType = {
    id?: true
    timestamp?: true
    trigger_type?: true
    overall_status?: true
    duration_ms?: true
    meta?: true
  }

  export type HealthCheckRunMaxAggregateInputType = {
    id?: true
    timestamp?: true
    trigger_type?: true
    overall_status?: true
    duration_ms?: true
    meta?: true
  }

  export type HealthCheckRunCountAggregateInputType = {
    id?: true
    timestamp?: true
    trigger_type?: true
    overall_status?: true
    duration_ms?: true
    meta?: true
    _all?: true
  }

  export type HealthCheckRunAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which HealthCheckRun to aggregate.
     */
    where?: HealthCheckRunWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HealthCheckRuns to fetch.
     */
    orderBy?: HealthCheckRunOrderByWithRelationInput | HealthCheckRunOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: HealthCheckRunWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HealthCheckRuns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HealthCheckRuns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned HealthCheckRuns
    **/
    _count?: true | HealthCheckRunCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: HealthCheckRunAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: HealthCheckRunSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: HealthCheckRunMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: HealthCheckRunMaxAggregateInputType
  }

  export type GetHealthCheckRunAggregateType<T extends HealthCheckRunAggregateArgs> = {
        [P in keyof T & keyof AggregateHealthCheckRun]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateHealthCheckRun[P]>
      : GetScalarType<T[P], AggregateHealthCheckRun[P]>
  }




  export type HealthCheckRunGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: HealthCheckRunWhereInput
    orderBy?: HealthCheckRunOrderByWithAggregationInput | HealthCheckRunOrderByWithAggregationInput[]
    by: HealthCheckRunScalarFieldEnum[] | HealthCheckRunScalarFieldEnum
    having?: HealthCheckRunScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: HealthCheckRunCountAggregateInputType | true
    _avg?: HealthCheckRunAvgAggregateInputType
    _sum?: HealthCheckRunSumAggregateInputType
    _min?: HealthCheckRunMinAggregateInputType
    _max?: HealthCheckRunMaxAggregateInputType
  }

  export type HealthCheckRunGroupByOutputType = {
    id: string
    timestamp: Date
    trigger_type: string
    overall_status: string
    duration_ms: number
    meta: string | null
    _count: HealthCheckRunCountAggregateOutputType | null
    _avg: HealthCheckRunAvgAggregateOutputType | null
    _sum: HealthCheckRunSumAggregateOutputType | null
    _min: HealthCheckRunMinAggregateOutputType | null
    _max: HealthCheckRunMaxAggregateOutputType | null
  }

  type GetHealthCheckRunGroupByPayload<T extends HealthCheckRunGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<HealthCheckRunGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof HealthCheckRunGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], HealthCheckRunGroupByOutputType[P]>
            : GetScalarType<T[P], HealthCheckRunGroupByOutputType[P]>
        }
      >
    >


  export type HealthCheckRunSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    timestamp?: boolean
    trigger_type?: boolean
    overall_status?: boolean
    duration_ms?: boolean
    meta?: boolean
    results?: boolean | HealthCheckRun$resultsArgs<ExtArgs>
    _count?: boolean | HealthCheckRunCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["healthCheckRun"]>

  export type HealthCheckRunSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    timestamp?: boolean
    trigger_type?: boolean
    overall_status?: boolean
    duration_ms?: boolean
    meta?: boolean
  }, ExtArgs["result"]["healthCheckRun"]>

  export type HealthCheckRunSelectScalar = {
    id?: boolean
    timestamp?: boolean
    trigger_type?: boolean
    overall_status?: boolean
    duration_ms?: boolean
    meta?: boolean
  }

  export type HealthCheckRunInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    results?: boolean | HealthCheckRun$resultsArgs<ExtArgs>
    _count?: boolean | HealthCheckRunCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type HealthCheckRunIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $HealthCheckRunPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "HealthCheckRun"
    objects: {
      results: Prisma.$HealthTestResultPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      timestamp: Date
      trigger_type: string
      overall_status: string
      duration_ms: number
      meta: string | null
    }, ExtArgs["result"]["healthCheckRun"]>
    composites: {}
  }

  type HealthCheckRunGetPayload<S extends boolean | null | undefined | HealthCheckRunDefaultArgs> = $Result.GetResult<Prisma.$HealthCheckRunPayload, S>

  type HealthCheckRunCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<HealthCheckRunFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: HealthCheckRunCountAggregateInputType | true
    }

  export interface HealthCheckRunDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['HealthCheckRun'], meta: { name: 'HealthCheckRun' } }
    /**
     * Find zero or one HealthCheckRun that matches the filter.
     * @param {HealthCheckRunFindUniqueArgs} args - Arguments to find a HealthCheckRun
     * @example
     * // Get one HealthCheckRun
     * const healthCheckRun = await prisma.healthCheckRun.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends HealthCheckRunFindUniqueArgs>(args: SelectSubset<T, HealthCheckRunFindUniqueArgs<ExtArgs>>): Prisma__HealthCheckRunClient<$Result.GetResult<Prisma.$HealthCheckRunPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one HealthCheckRun that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {HealthCheckRunFindUniqueOrThrowArgs} args - Arguments to find a HealthCheckRun
     * @example
     * // Get one HealthCheckRun
     * const healthCheckRun = await prisma.healthCheckRun.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends HealthCheckRunFindUniqueOrThrowArgs>(args: SelectSubset<T, HealthCheckRunFindUniqueOrThrowArgs<ExtArgs>>): Prisma__HealthCheckRunClient<$Result.GetResult<Prisma.$HealthCheckRunPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first HealthCheckRun that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthCheckRunFindFirstArgs} args - Arguments to find a HealthCheckRun
     * @example
     * // Get one HealthCheckRun
     * const healthCheckRun = await prisma.healthCheckRun.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends HealthCheckRunFindFirstArgs>(args?: SelectSubset<T, HealthCheckRunFindFirstArgs<ExtArgs>>): Prisma__HealthCheckRunClient<$Result.GetResult<Prisma.$HealthCheckRunPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first HealthCheckRun that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthCheckRunFindFirstOrThrowArgs} args - Arguments to find a HealthCheckRun
     * @example
     * // Get one HealthCheckRun
     * const healthCheckRun = await prisma.healthCheckRun.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends HealthCheckRunFindFirstOrThrowArgs>(args?: SelectSubset<T, HealthCheckRunFindFirstOrThrowArgs<ExtArgs>>): Prisma__HealthCheckRunClient<$Result.GetResult<Prisma.$HealthCheckRunPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more HealthCheckRuns that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthCheckRunFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all HealthCheckRuns
     * const healthCheckRuns = await prisma.healthCheckRun.findMany()
     * 
     * // Get first 10 HealthCheckRuns
     * const healthCheckRuns = await prisma.healthCheckRun.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const healthCheckRunWithIdOnly = await prisma.healthCheckRun.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends HealthCheckRunFindManyArgs>(args?: SelectSubset<T, HealthCheckRunFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HealthCheckRunPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a HealthCheckRun.
     * @param {HealthCheckRunCreateArgs} args - Arguments to create a HealthCheckRun.
     * @example
     * // Create one HealthCheckRun
     * const HealthCheckRun = await prisma.healthCheckRun.create({
     *   data: {
     *     // ... data to create a HealthCheckRun
     *   }
     * })
     * 
     */
    create<T extends HealthCheckRunCreateArgs>(args: SelectSubset<T, HealthCheckRunCreateArgs<ExtArgs>>): Prisma__HealthCheckRunClient<$Result.GetResult<Prisma.$HealthCheckRunPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many HealthCheckRuns.
     * @param {HealthCheckRunCreateManyArgs} args - Arguments to create many HealthCheckRuns.
     * @example
     * // Create many HealthCheckRuns
     * const healthCheckRun = await prisma.healthCheckRun.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends HealthCheckRunCreateManyArgs>(args?: SelectSubset<T, HealthCheckRunCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many HealthCheckRuns and returns the data saved in the database.
     * @param {HealthCheckRunCreateManyAndReturnArgs} args - Arguments to create many HealthCheckRuns.
     * @example
     * // Create many HealthCheckRuns
     * const healthCheckRun = await prisma.healthCheckRun.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many HealthCheckRuns and only return the `id`
     * const healthCheckRunWithIdOnly = await prisma.healthCheckRun.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends HealthCheckRunCreateManyAndReturnArgs>(args?: SelectSubset<T, HealthCheckRunCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HealthCheckRunPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a HealthCheckRun.
     * @param {HealthCheckRunDeleteArgs} args - Arguments to delete one HealthCheckRun.
     * @example
     * // Delete one HealthCheckRun
     * const HealthCheckRun = await prisma.healthCheckRun.delete({
     *   where: {
     *     // ... filter to delete one HealthCheckRun
     *   }
     * })
     * 
     */
    delete<T extends HealthCheckRunDeleteArgs>(args: SelectSubset<T, HealthCheckRunDeleteArgs<ExtArgs>>): Prisma__HealthCheckRunClient<$Result.GetResult<Prisma.$HealthCheckRunPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one HealthCheckRun.
     * @param {HealthCheckRunUpdateArgs} args - Arguments to update one HealthCheckRun.
     * @example
     * // Update one HealthCheckRun
     * const healthCheckRun = await prisma.healthCheckRun.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends HealthCheckRunUpdateArgs>(args: SelectSubset<T, HealthCheckRunUpdateArgs<ExtArgs>>): Prisma__HealthCheckRunClient<$Result.GetResult<Prisma.$HealthCheckRunPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more HealthCheckRuns.
     * @param {HealthCheckRunDeleteManyArgs} args - Arguments to filter HealthCheckRuns to delete.
     * @example
     * // Delete a few HealthCheckRuns
     * const { count } = await prisma.healthCheckRun.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends HealthCheckRunDeleteManyArgs>(args?: SelectSubset<T, HealthCheckRunDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more HealthCheckRuns.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthCheckRunUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many HealthCheckRuns
     * const healthCheckRun = await prisma.healthCheckRun.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends HealthCheckRunUpdateManyArgs>(args: SelectSubset<T, HealthCheckRunUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one HealthCheckRun.
     * @param {HealthCheckRunUpsertArgs} args - Arguments to update or create a HealthCheckRun.
     * @example
     * // Update or create a HealthCheckRun
     * const healthCheckRun = await prisma.healthCheckRun.upsert({
     *   create: {
     *     // ... data to create a HealthCheckRun
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the HealthCheckRun we want to update
     *   }
     * })
     */
    upsert<T extends HealthCheckRunUpsertArgs>(args: SelectSubset<T, HealthCheckRunUpsertArgs<ExtArgs>>): Prisma__HealthCheckRunClient<$Result.GetResult<Prisma.$HealthCheckRunPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of HealthCheckRuns.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthCheckRunCountArgs} args - Arguments to filter HealthCheckRuns to count.
     * @example
     * // Count the number of HealthCheckRuns
     * const count = await prisma.healthCheckRun.count({
     *   where: {
     *     // ... the filter for the HealthCheckRuns we want to count
     *   }
     * })
    **/
    count<T extends HealthCheckRunCountArgs>(
      args?: Subset<T, HealthCheckRunCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], HealthCheckRunCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a HealthCheckRun.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthCheckRunAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends HealthCheckRunAggregateArgs>(args: Subset<T, HealthCheckRunAggregateArgs>): Prisma.PrismaPromise<GetHealthCheckRunAggregateType<T>>

    /**
     * Group by HealthCheckRun.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthCheckRunGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends HealthCheckRunGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: HealthCheckRunGroupByArgs['orderBy'] }
        : { orderBy?: HealthCheckRunGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, HealthCheckRunGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetHealthCheckRunGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the HealthCheckRun model
   */
  readonly fields: HealthCheckRunFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for HealthCheckRun.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__HealthCheckRunClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    results<T extends HealthCheckRun$resultsArgs<ExtArgs> = {}>(args?: Subset<T, HealthCheckRun$resultsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HealthTestResultPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the HealthCheckRun model
   */ 
  interface HealthCheckRunFieldRefs {
    readonly id: FieldRef<"HealthCheckRun", 'String'>
    readonly timestamp: FieldRef<"HealthCheckRun", 'DateTime'>
    readonly trigger_type: FieldRef<"HealthCheckRun", 'String'>
    readonly overall_status: FieldRef<"HealthCheckRun", 'String'>
    readonly duration_ms: FieldRef<"HealthCheckRun", 'Int'>
    readonly meta: FieldRef<"HealthCheckRun", 'String'>
  }
    

  // Custom InputTypes
  /**
   * HealthCheckRun findUnique
   */
  export type HealthCheckRunFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthCheckRun
     */
    select?: HealthCheckRunSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthCheckRunInclude<ExtArgs> | null
    /**
     * Filter, which HealthCheckRun to fetch.
     */
    where: HealthCheckRunWhereUniqueInput
  }

  /**
   * HealthCheckRun findUniqueOrThrow
   */
  export type HealthCheckRunFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthCheckRun
     */
    select?: HealthCheckRunSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthCheckRunInclude<ExtArgs> | null
    /**
     * Filter, which HealthCheckRun to fetch.
     */
    where: HealthCheckRunWhereUniqueInput
  }

  /**
   * HealthCheckRun findFirst
   */
  export type HealthCheckRunFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthCheckRun
     */
    select?: HealthCheckRunSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthCheckRunInclude<ExtArgs> | null
    /**
     * Filter, which HealthCheckRun to fetch.
     */
    where?: HealthCheckRunWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HealthCheckRuns to fetch.
     */
    orderBy?: HealthCheckRunOrderByWithRelationInput | HealthCheckRunOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for HealthCheckRuns.
     */
    cursor?: HealthCheckRunWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HealthCheckRuns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HealthCheckRuns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of HealthCheckRuns.
     */
    distinct?: HealthCheckRunScalarFieldEnum | HealthCheckRunScalarFieldEnum[]
  }

  /**
   * HealthCheckRun findFirstOrThrow
   */
  export type HealthCheckRunFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthCheckRun
     */
    select?: HealthCheckRunSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthCheckRunInclude<ExtArgs> | null
    /**
     * Filter, which HealthCheckRun to fetch.
     */
    where?: HealthCheckRunWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HealthCheckRuns to fetch.
     */
    orderBy?: HealthCheckRunOrderByWithRelationInput | HealthCheckRunOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for HealthCheckRuns.
     */
    cursor?: HealthCheckRunWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HealthCheckRuns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HealthCheckRuns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of HealthCheckRuns.
     */
    distinct?: HealthCheckRunScalarFieldEnum | HealthCheckRunScalarFieldEnum[]
  }

  /**
   * HealthCheckRun findMany
   */
  export type HealthCheckRunFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthCheckRun
     */
    select?: HealthCheckRunSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthCheckRunInclude<ExtArgs> | null
    /**
     * Filter, which HealthCheckRuns to fetch.
     */
    where?: HealthCheckRunWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HealthCheckRuns to fetch.
     */
    orderBy?: HealthCheckRunOrderByWithRelationInput | HealthCheckRunOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing HealthCheckRuns.
     */
    cursor?: HealthCheckRunWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HealthCheckRuns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HealthCheckRuns.
     */
    skip?: number
    distinct?: HealthCheckRunScalarFieldEnum | HealthCheckRunScalarFieldEnum[]
  }

  /**
   * HealthCheckRun create
   */
  export type HealthCheckRunCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthCheckRun
     */
    select?: HealthCheckRunSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthCheckRunInclude<ExtArgs> | null
    /**
     * The data needed to create a HealthCheckRun.
     */
    data: XOR<HealthCheckRunCreateInput, HealthCheckRunUncheckedCreateInput>
  }

  /**
   * HealthCheckRun createMany
   */
  export type HealthCheckRunCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many HealthCheckRuns.
     */
    data: HealthCheckRunCreateManyInput | HealthCheckRunCreateManyInput[]
  }

  /**
   * HealthCheckRun createManyAndReturn
   */
  export type HealthCheckRunCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthCheckRun
     */
    select?: HealthCheckRunSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many HealthCheckRuns.
     */
    data: HealthCheckRunCreateManyInput | HealthCheckRunCreateManyInput[]
  }

  /**
   * HealthCheckRun update
   */
  export type HealthCheckRunUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthCheckRun
     */
    select?: HealthCheckRunSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthCheckRunInclude<ExtArgs> | null
    /**
     * The data needed to update a HealthCheckRun.
     */
    data: XOR<HealthCheckRunUpdateInput, HealthCheckRunUncheckedUpdateInput>
    /**
     * Choose, which HealthCheckRun to update.
     */
    where: HealthCheckRunWhereUniqueInput
  }

  /**
   * HealthCheckRun updateMany
   */
  export type HealthCheckRunUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update HealthCheckRuns.
     */
    data: XOR<HealthCheckRunUpdateManyMutationInput, HealthCheckRunUncheckedUpdateManyInput>
    /**
     * Filter which HealthCheckRuns to update
     */
    where?: HealthCheckRunWhereInput
  }

  /**
   * HealthCheckRun upsert
   */
  export type HealthCheckRunUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthCheckRun
     */
    select?: HealthCheckRunSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthCheckRunInclude<ExtArgs> | null
    /**
     * The filter to search for the HealthCheckRun to update in case it exists.
     */
    where: HealthCheckRunWhereUniqueInput
    /**
     * In case the HealthCheckRun found by the `where` argument doesn't exist, create a new HealthCheckRun with this data.
     */
    create: XOR<HealthCheckRunCreateInput, HealthCheckRunUncheckedCreateInput>
    /**
     * In case the HealthCheckRun was found with the provided `where` argument, update it with this data.
     */
    update: XOR<HealthCheckRunUpdateInput, HealthCheckRunUncheckedUpdateInput>
  }

  /**
   * HealthCheckRun delete
   */
  export type HealthCheckRunDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthCheckRun
     */
    select?: HealthCheckRunSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthCheckRunInclude<ExtArgs> | null
    /**
     * Filter which HealthCheckRun to delete.
     */
    where: HealthCheckRunWhereUniqueInput
  }

  /**
   * HealthCheckRun deleteMany
   */
  export type HealthCheckRunDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which HealthCheckRuns to delete
     */
    where?: HealthCheckRunWhereInput
  }

  /**
   * HealthCheckRun.results
   */
  export type HealthCheckRun$resultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthTestResult
     */
    select?: HealthTestResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthTestResultInclude<ExtArgs> | null
    where?: HealthTestResultWhereInput
    orderBy?: HealthTestResultOrderByWithRelationInput | HealthTestResultOrderByWithRelationInput[]
    cursor?: HealthTestResultWhereUniqueInput
    take?: number
    skip?: number
    distinct?: HealthTestResultScalarFieldEnum | HealthTestResultScalarFieldEnum[]
  }

  /**
   * HealthCheckRun without action
   */
  export type HealthCheckRunDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthCheckRun
     */
    select?: HealthCheckRunSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthCheckRunInclude<ExtArgs> | null
  }


  /**
   * Model Thread
   */

  export type AggregateThread = {
    _count: ThreadCountAggregateOutputType | null
    _min: ThreadMinAggregateOutputType | null
    _max: ThreadMaxAggregateOutputType | null
  }

  export type ThreadMinAggregateOutputType = {
    id: string | null
    title: string | null
    agentId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ThreadMaxAggregateOutputType = {
    id: string | null
    title: string | null
    agentId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ThreadCountAggregateOutputType = {
    id: number
    title: number
    agentId: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ThreadMinAggregateInputType = {
    id?: true
    title?: true
    agentId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ThreadMaxAggregateInputType = {
    id?: true
    title?: true
    agentId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ThreadCountAggregateInputType = {
    id?: true
    title?: true
    agentId?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ThreadAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Thread to aggregate.
     */
    where?: ThreadWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Threads to fetch.
     */
    orderBy?: ThreadOrderByWithRelationInput | ThreadOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ThreadWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Threads from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Threads.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Threads
    **/
    _count?: true | ThreadCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ThreadMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ThreadMaxAggregateInputType
  }

  export type GetThreadAggregateType<T extends ThreadAggregateArgs> = {
        [P in keyof T & keyof AggregateThread]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateThread[P]>
      : GetScalarType<T[P], AggregateThread[P]>
  }




  export type ThreadGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ThreadWhereInput
    orderBy?: ThreadOrderByWithAggregationInput | ThreadOrderByWithAggregationInput[]
    by: ThreadScalarFieldEnum[] | ThreadScalarFieldEnum
    having?: ThreadScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ThreadCountAggregateInputType | true
    _min?: ThreadMinAggregateInputType
    _max?: ThreadMaxAggregateInputType
  }

  export type ThreadGroupByOutputType = {
    id: string
    title: string | null
    agentId: string
    createdAt: Date
    updatedAt: Date
    _count: ThreadCountAggregateOutputType | null
    _min: ThreadMinAggregateOutputType | null
    _max: ThreadMaxAggregateOutputType | null
  }

  type GetThreadGroupByPayload<T extends ThreadGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ThreadGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ThreadGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ThreadGroupByOutputType[P]>
            : GetScalarType<T[P], ThreadGroupByOutputType[P]>
        }
      >
    >


  export type ThreadSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    agentId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    messages?: boolean | Thread$messagesArgs<ExtArgs>
    _count?: boolean | ThreadCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["thread"]>

  export type ThreadSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    agentId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["thread"]>

  export type ThreadSelectScalar = {
    id?: boolean
    title?: boolean
    agentId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ThreadInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    messages?: boolean | Thread$messagesArgs<ExtArgs>
    _count?: boolean | ThreadCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ThreadIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ThreadPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Thread"
    objects: {
      messages: Prisma.$MessagePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      title: string | null
      agentId: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["thread"]>
    composites: {}
  }

  type ThreadGetPayload<S extends boolean | null | undefined | ThreadDefaultArgs> = $Result.GetResult<Prisma.$ThreadPayload, S>

  type ThreadCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ThreadFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ThreadCountAggregateInputType | true
    }

  export interface ThreadDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Thread'], meta: { name: 'Thread' } }
    /**
     * Find zero or one Thread that matches the filter.
     * @param {ThreadFindUniqueArgs} args - Arguments to find a Thread
     * @example
     * // Get one Thread
     * const thread = await prisma.thread.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ThreadFindUniqueArgs>(args: SelectSubset<T, ThreadFindUniqueArgs<ExtArgs>>): Prisma__ThreadClient<$Result.GetResult<Prisma.$ThreadPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Thread that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ThreadFindUniqueOrThrowArgs} args - Arguments to find a Thread
     * @example
     * // Get one Thread
     * const thread = await prisma.thread.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ThreadFindUniqueOrThrowArgs>(args: SelectSubset<T, ThreadFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ThreadClient<$Result.GetResult<Prisma.$ThreadPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Thread that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ThreadFindFirstArgs} args - Arguments to find a Thread
     * @example
     * // Get one Thread
     * const thread = await prisma.thread.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ThreadFindFirstArgs>(args?: SelectSubset<T, ThreadFindFirstArgs<ExtArgs>>): Prisma__ThreadClient<$Result.GetResult<Prisma.$ThreadPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Thread that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ThreadFindFirstOrThrowArgs} args - Arguments to find a Thread
     * @example
     * // Get one Thread
     * const thread = await prisma.thread.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ThreadFindFirstOrThrowArgs>(args?: SelectSubset<T, ThreadFindFirstOrThrowArgs<ExtArgs>>): Prisma__ThreadClient<$Result.GetResult<Prisma.$ThreadPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Threads that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ThreadFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Threads
     * const threads = await prisma.thread.findMany()
     * 
     * // Get first 10 Threads
     * const threads = await prisma.thread.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const threadWithIdOnly = await prisma.thread.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ThreadFindManyArgs>(args?: SelectSubset<T, ThreadFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ThreadPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Thread.
     * @param {ThreadCreateArgs} args - Arguments to create a Thread.
     * @example
     * // Create one Thread
     * const Thread = await prisma.thread.create({
     *   data: {
     *     // ... data to create a Thread
     *   }
     * })
     * 
     */
    create<T extends ThreadCreateArgs>(args: SelectSubset<T, ThreadCreateArgs<ExtArgs>>): Prisma__ThreadClient<$Result.GetResult<Prisma.$ThreadPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Threads.
     * @param {ThreadCreateManyArgs} args - Arguments to create many Threads.
     * @example
     * // Create many Threads
     * const thread = await prisma.thread.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ThreadCreateManyArgs>(args?: SelectSubset<T, ThreadCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Threads and returns the data saved in the database.
     * @param {ThreadCreateManyAndReturnArgs} args - Arguments to create many Threads.
     * @example
     * // Create many Threads
     * const thread = await prisma.thread.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Threads and only return the `id`
     * const threadWithIdOnly = await prisma.thread.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ThreadCreateManyAndReturnArgs>(args?: SelectSubset<T, ThreadCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ThreadPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Thread.
     * @param {ThreadDeleteArgs} args - Arguments to delete one Thread.
     * @example
     * // Delete one Thread
     * const Thread = await prisma.thread.delete({
     *   where: {
     *     // ... filter to delete one Thread
     *   }
     * })
     * 
     */
    delete<T extends ThreadDeleteArgs>(args: SelectSubset<T, ThreadDeleteArgs<ExtArgs>>): Prisma__ThreadClient<$Result.GetResult<Prisma.$ThreadPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Thread.
     * @param {ThreadUpdateArgs} args - Arguments to update one Thread.
     * @example
     * // Update one Thread
     * const thread = await prisma.thread.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ThreadUpdateArgs>(args: SelectSubset<T, ThreadUpdateArgs<ExtArgs>>): Prisma__ThreadClient<$Result.GetResult<Prisma.$ThreadPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Threads.
     * @param {ThreadDeleteManyArgs} args - Arguments to filter Threads to delete.
     * @example
     * // Delete a few Threads
     * const { count } = await prisma.thread.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ThreadDeleteManyArgs>(args?: SelectSubset<T, ThreadDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Threads.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ThreadUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Threads
     * const thread = await prisma.thread.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ThreadUpdateManyArgs>(args: SelectSubset<T, ThreadUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Thread.
     * @param {ThreadUpsertArgs} args - Arguments to update or create a Thread.
     * @example
     * // Update or create a Thread
     * const thread = await prisma.thread.upsert({
     *   create: {
     *     // ... data to create a Thread
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Thread we want to update
     *   }
     * })
     */
    upsert<T extends ThreadUpsertArgs>(args: SelectSubset<T, ThreadUpsertArgs<ExtArgs>>): Prisma__ThreadClient<$Result.GetResult<Prisma.$ThreadPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Threads.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ThreadCountArgs} args - Arguments to filter Threads to count.
     * @example
     * // Count the number of Threads
     * const count = await prisma.thread.count({
     *   where: {
     *     // ... the filter for the Threads we want to count
     *   }
     * })
    **/
    count<T extends ThreadCountArgs>(
      args?: Subset<T, ThreadCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ThreadCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Thread.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ThreadAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ThreadAggregateArgs>(args: Subset<T, ThreadAggregateArgs>): Prisma.PrismaPromise<GetThreadAggregateType<T>>

    /**
     * Group by Thread.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ThreadGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ThreadGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ThreadGroupByArgs['orderBy'] }
        : { orderBy?: ThreadGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ThreadGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetThreadGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Thread model
   */
  readonly fields: ThreadFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Thread.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ThreadClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    messages<T extends Thread$messagesArgs<ExtArgs> = {}>(args?: Subset<T, Thread$messagesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MessagePayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Thread model
   */ 
  interface ThreadFieldRefs {
    readonly id: FieldRef<"Thread", 'String'>
    readonly title: FieldRef<"Thread", 'String'>
    readonly agentId: FieldRef<"Thread", 'String'>
    readonly createdAt: FieldRef<"Thread", 'DateTime'>
    readonly updatedAt: FieldRef<"Thread", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Thread findUnique
   */
  export type ThreadFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Thread
     */
    select?: ThreadSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ThreadInclude<ExtArgs> | null
    /**
     * Filter, which Thread to fetch.
     */
    where: ThreadWhereUniqueInput
  }

  /**
   * Thread findUniqueOrThrow
   */
  export type ThreadFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Thread
     */
    select?: ThreadSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ThreadInclude<ExtArgs> | null
    /**
     * Filter, which Thread to fetch.
     */
    where: ThreadWhereUniqueInput
  }

  /**
   * Thread findFirst
   */
  export type ThreadFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Thread
     */
    select?: ThreadSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ThreadInclude<ExtArgs> | null
    /**
     * Filter, which Thread to fetch.
     */
    where?: ThreadWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Threads to fetch.
     */
    orderBy?: ThreadOrderByWithRelationInput | ThreadOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Threads.
     */
    cursor?: ThreadWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Threads from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Threads.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Threads.
     */
    distinct?: ThreadScalarFieldEnum | ThreadScalarFieldEnum[]
  }

  /**
   * Thread findFirstOrThrow
   */
  export type ThreadFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Thread
     */
    select?: ThreadSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ThreadInclude<ExtArgs> | null
    /**
     * Filter, which Thread to fetch.
     */
    where?: ThreadWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Threads to fetch.
     */
    orderBy?: ThreadOrderByWithRelationInput | ThreadOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Threads.
     */
    cursor?: ThreadWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Threads from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Threads.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Threads.
     */
    distinct?: ThreadScalarFieldEnum | ThreadScalarFieldEnum[]
  }

  /**
   * Thread findMany
   */
  export type ThreadFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Thread
     */
    select?: ThreadSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ThreadInclude<ExtArgs> | null
    /**
     * Filter, which Threads to fetch.
     */
    where?: ThreadWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Threads to fetch.
     */
    orderBy?: ThreadOrderByWithRelationInput | ThreadOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Threads.
     */
    cursor?: ThreadWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Threads from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Threads.
     */
    skip?: number
    distinct?: ThreadScalarFieldEnum | ThreadScalarFieldEnum[]
  }

  /**
   * Thread create
   */
  export type ThreadCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Thread
     */
    select?: ThreadSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ThreadInclude<ExtArgs> | null
    /**
     * The data needed to create a Thread.
     */
    data: XOR<ThreadCreateInput, ThreadUncheckedCreateInput>
  }

  /**
   * Thread createMany
   */
  export type ThreadCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Threads.
     */
    data: ThreadCreateManyInput | ThreadCreateManyInput[]
  }

  /**
   * Thread createManyAndReturn
   */
  export type ThreadCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Thread
     */
    select?: ThreadSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Threads.
     */
    data: ThreadCreateManyInput | ThreadCreateManyInput[]
  }

  /**
   * Thread update
   */
  export type ThreadUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Thread
     */
    select?: ThreadSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ThreadInclude<ExtArgs> | null
    /**
     * The data needed to update a Thread.
     */
    data: XOR<ThreadUpdateInput, ThreadUncheckedUpdateInput>
    /**
     * Choose, which Thread to update.
     */
    where: ThreadWhereUniqueInput
  }

  /**
   * Thread updateMany
   */
  export type ThreadUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Threads.
     */
    data: XOR<ThreadUpdateManyMutationInput, ThreadUncheckedUpdateManyInput>
    /**
     * Filter which Threads to update
     */
    where?: ThreadWhereInput
  }

  /**
   * Thread upsert
   */
  export type ThreadUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Thread
     */
    select?: ThreadSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ThreadInclude<ExtArgs> | null
    /**
     * The filter to search for the Thread to update in case it exists.
     */
    where: ThreadWhereUniqueInput
    /**
     * In case the Thread found by the `where` argument doesn't exist, create a new Thread with this data.
     */
    create: XOR<ThreadCreateInput, ThreadUncheckedCreateInput>
    /**
     * In case the Thread was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ThreadUpdateInput, ThreadUncheckedUpdateInput>
  }

  /**
   * Thread delete
   */
  export type ThreadDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Thread
     */
    select?: ThreadSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ThreadInclude<ExtArgs> | null
    /**
     * Filter which Thread to delete.
     */
    where: ThreadWhereUniqueInput
  }

  /**
   * Thread deleteMany
   */
  export type ThreadDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Threads to delete
     */
    where?: ThreadWhereInput
  }

  /**
   * Thread.messages
   */
  export type Thread$messagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Message
     */
    select?: MessageSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MessageInclude<ExtArgs> | null
    where?: MessageWhereInput
    orderBy?: MessageOrderByWithRelationInput | MessageOrderByWithRelationInput[]
    cursor?: MessageWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MessageScalarFieldEnum | MessageScalarFieldEnum[]
  }

  /**
   * Thread without action
   */
  export type ThreadDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Thread
     */
    select?: ThreadSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ThreadInclude<ExtArgs> | null
  }


  /**
   * Model Message
   */

  export type AggregateMessage = {
    _count: MessageCountAggregateOutputType | null
    _min: MessageMinAggregateOutputType | null
    _max: MessageMaxAggregateOutputType | null
  }

  export type MessageMinAggregateOutputType = {
    id: string | null
    threadId: string | null
    role: string | null
    content: string | null
    metadata: string | null
    createdAt: Date | null
  }

  export type MessageMaxAggregateOutputType = {
    id: string | null
    threadId: string | null
    role: string | null
    content: string | null
    metadata: string | null
    createdAt: Date | null
  }

  export type MessageCountAggregateOutputType = {
    id: number
    threadId: number
    role: number
    content: number
    metadata: number
    createdAt: number
    _all: number
  }


  export type MessageMinAggregateInputType = {
    id?: true
    threadId?: true
    role?: true
    content?: true
    metadata?: true
    createdAt?: true
  }

  export type MessageMaxAggregateInputType = {
    id?: true
    threadId?: true
    role?: true
    content?: true
    metadata?: true
    createdAt?: true
  }

  export type MessageCountAggregateInputType = {
    id?: true
    threadId?: true
    role?: true
    content?: true
    metadata?: true
    createdAt?: true
    _all?: true
  }

  export type MessageAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Message to aggregate.
     */
    where?: MessageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Messages to fetch.
     */
    orderBy?: MessageOrderByWithRelationInput | MessageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MessageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Messages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Messages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Messages
    **/
    _count?: true | MessageCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MessageMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MessageMaxAggregateInputType
  }

  export type GetMessageAggregateType<T extends MessageAggregateArgs> = {
        [P in keyof T & keyof AggregateMessage]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMessage[P]>
      : GetScalarType<T[P], AggregateMessage[P]>
  }




  export type MessageGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MessageWhereInput
    orderBy?: MessageOrderByWithAggregationInput | MessageOrderByWithAggregationInput[]
    by: MessageScalarFieldEnum[] | MessageScalarFieldEnum
    having?: MessageScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MessageCountAggregateInputType | true
    _min?: MessageMinAggregateInputType
    _max?: MessageMaxAggregateInputType
  }

  export type MessageGroupByOutputType = {
    id: string
    threadId: string
    role: string
    content: string
    metadata: string | null
    createdAt: Date
    _count: MessageCountAggregateOutputType | null
    _min: MessageMinAggregateOutputType | null
    _max: MessageMaxAggregateOutputType | null
  }

  type GetMessageGroupByPayload<T extends MessageGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MessageGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MessageGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MessageGroupByOutputType[P]>
            : GetScalarType<T[P], MessageGroupByOutputType[P]>
        }
      >
    >


  export type MessageSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    threadId?: boolean
    role?: boolean
    content?: boolean
    metadata?: boolean
    createdAt?: boolean
    thread?: boolean | ThreadDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["message"]>

  export type MessageSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    threadId?: boolean
    role?: boolean
    content?: boolean
    metadata?: boolean
    createdAt?: boolean
    thread?: boolean | ThreadDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["message"]>

  export type MessageSelectScalar = {
    id?: boolean
    threadId?: boolean
    role?: boolean
    content?: boolean
    metadata?: boolean
    createdAt?: boolean
  }

  export type MessageInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    thread?: boolean | ThreadDefaultArgs<ExtArgs>
  }
  export type MessageIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    thread?: boolean | ThreadDefaultArgs<ExtArgs>
  }

  export type $MessagePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Message"
    objects: {
      thread: Prisma.$ThreadPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      threadId: string
      role: string
      content: string
      metadata: string | null
      createdAt: Date
    }, ExtArgs["result"]["message"]>
    composites: {}
  }

  type MessageGetPayload<S extends boolean | null | undefined | MessageDefaultArgs> = $Result.GetResult<Prisma.$MessagePayload, S>

  type MessageCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<MessageFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: MessageCountAggregateInputType | true
    }

  export interface MessageDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Message'], meta: { name: 'Message' } }
    /**
     * Find zero or one Message that matches the filter.
     * @param {MessageFindUniqueArgs} args - Arguments to find a Message
     * @example
     * // Get one Message
     * const message = await prisma.message.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MessageFindUniqueArgs>(args: SelectSubset<T, MessageFindUniqueArgs<ExtArgs>>): Prisma__MessageClient<$Result.GetResult<Prisma.$MessagePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Message that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {MessageFindUniqueOrThrowArgs} args - Arguments to find a Message
     * @example
     * // Get one Message
     * const message = await prisma.message.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MessageFindUniqueOrThrowArgs>(args: SelectSubset<T, MessageFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MessageClient<$Result.GetResult<Prisma.$MessagePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Message that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MessageFindFirstArgs} args - Arguments to find a Message
     * @example
     * // Get one Message
     * const message = await prisma.message.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MessageFindFirstArgs>(args?: SelectSubset<T, MessageFindFirstArgs<ExtArgs>>): Prisma__MessageClient<$Result.GetResult<Prisma.$MessagePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Message that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MessageFindFirstOrThrowArgs} args - Arguments to find a Message
     * @example
     * // Get one Message
     * const message = await prisma.message.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MessageFindFirstOrThrowArgs>(args?: SelectSubset<T, MessageFindFirstOrThrowArgs<ExtArgs>>): Prisma__MessageClient<$Result.GetResult<Prisma.$MessagePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Messages that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MessageFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Messages
     * const messages = await prisma.message.findMany()
     * 
     * // Get first 10 Messages
     * const messages = await prisma.message.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const messageWithIdOnly = await prisma.message.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MessageFindManyArgs>(args?: SelectSubset<T, MessageFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MessagePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Message.
     * @param {MessageCreateArgs} args - Arguments to create a Message.
     * @example
     * // Create one Message
     * const Message = await prisma.message.create({
     *   data: {
     *     // ... data to create a Message
     *   }
     * })
     * 
     */
    create<T extends MessageCreateArgs>(args: SelectSubset<T, MessageCreateArgs<ExtArgs>>): Prisma__MessageClient<$Result.GetResult<Prisma.$MessagePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Messages.
     * @param {MessageCreateManyArgs} args - Arguments to create many Messages.
     * @example
     * // Create many Messages
     * const message = await prisma.message.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MessageCreateManyArgs>(args?: SelectSubset<T, MessageCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Messages and returns the data saved in the database.
     * @param {MessageCreateManyAndReturnArgs} args - Arguments to create many Messages.
     * @example
     * // Create many Messages
     * const message = await prisma.message.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Messages and only return the `id`
     * const messageWithIdOnly = await prisma.message.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MessageCreateManyAndReturnArgs>(args?: SelectSubset<T, MessageCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MessagePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Message.
     * @param {MessageDeleteArgs} args - Arguments to delete one Message.
     * @example
     * // Delete one Message
     * const Message = await prisma.message.delete({
     *   where: {
     *     // ... filter to delete one Message
     *   }
     * })
     * 
     */
    delete<T extends MessageDeleteArgs>(args: SelectSubset<T, MessageDeleteArgs<ExtArgs>>): Prisma__MessageClient<$Result.GetResult<Prisma.$MessagePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Message.
     * @param {MessageUpdateArgs} args - Arguments to update one Message.
     * @example
     * // Update one Message
     * const message = await prisma.message.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MessageUpdateArgs>(args: SelectSubset<T, MessageUpdateArgs<ExtArgs>>): Prisma__MessageClient<$Result.GetResult<Prisma.$MessagePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Messages.
     * @param {MessageDeleteManyArgs} args - Arguments to filter Messages to delete.
     * @example
     * // Delete a few Messages
     * const { count } = await prisma.message.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MessageDeleteManyArgs>(args?: SelectSubset<T, MessageDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Messages.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MessageUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Messages
     * const message = await prisma.message.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MessageUpdateManyArgs>(args: SelectSubset<T, MessageUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Message.
     * @param {MessageUpsertArgs} args - Arguments to update or create a Message.
     * @example
     * // Update or create a Message
     * const message = await prisma.message.upsert({
     *   create: {
     *     // ... data to create a Message
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Message we want to update
     *   }
     * })
     */
    upsert<T extends MessageUpsertArgs>(args: SelectSubset<T, MessageUpsertArgs<ExtArgs>>): Prisma__MessageClient<$Result.GetResult<Prisma.$MessagePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Messages.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MessageCountArgs} args - Arguments to filter Messages to count.
     * @example
     * // Count the number of Messages
     * const count = await prisma.message.count({
     *   where: {
     *     // ... the filter for the Messages we want to count
     *   }
     * })
    **/
    count<T extends MessageCountArgs>(
      args?: Subset<T, MessageCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MessageCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Message.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MessageAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MessageAggregateArgs>(args: Subset<T, MessageAggregateArgs>): Prisma.PrismaPromise<GetMessageAggregateType<T>>

    /**
     * Group by Message.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MessageGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends MessageGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MessageGroupByArgs['orderBy'] }
        : { orderBy?: MessageGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, MessageGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMessageGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Message model
   */
  readonly fields: MessageFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Message.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MessageClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    thread<T extends ThreadDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ThreadDefaultArgs<ExtArgs>>): Prisma__ThreadClient<$Result.GetResult<Prisma.$ThreadPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Message model
   */ 
  interface MessageFieldRefs {
    readonly id: FieldRef<"Message", 'String'>
    readonly threadId: FieldRef<"Message", 'String'>
    readonly role: FieldRef<"Message", 'String'>
    readonly content: FieldRef<"Message", 'String'>
    readonly metadata: FieldRef<"Message", 'String'>
    readonly createdAt: FieldRef<"Message", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Message findUnique
   */
  export type MessageFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Message
     */
    select?: MessageSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MessageInclude<ExtArgs> | null
    /**
     * Filter, which Message to fetch.
     */
    where: MessageWhereUniqueInput
  }

  /**
   * Message findUniqueOrThrow
   */
  export type MessageFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Message
     */
    select?: MessageSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MessageInclude<ExtArgs> | null
    /**
     * Filter, which Message to fetch.
     */
    where: MessageWhereUniqueInput
  }

  /**
   * Message findFirst
   */
  export type MessageFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Message
     */
    select?: MessageSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MessageInclude<ExtArgs> | null
    /**
     * Filter, which Message to fetch.
     */
    where?: MessageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Messages to fetch.
     */
    orderBy?: MessageOrderByWithRelationInput | MessageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Messages.
     */
    cursor?: MessageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Messages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Messages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Messages.
     */
    distinct?: MessageScalarFieldEnum | MessageScalarFieldEnum[]
  }

  /**
   * Message findFirstOrThrow
   */
  export type MessageFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Message
     */
    select?: MessageSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MessageInclude<ExtArgs> | null
    /**
     * Filter, which Message to fetch.
     */
    where?: MessageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Messages to fetch.
     */
    orderBy?: MessageOrderByWithRelationInput | MessageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Messages.
     */
    cursor?: MessageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Messages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Messages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Messages.
     */
    distinct?: MessageScalarFieldEnum | MessageScalarFieldEnum[]
  }

  /**
   * Message findMany
   */
  export type MessageFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Message
     */
    select?: MessageSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MessageInclude<ExtArgs> | null
    /**
     * Filter, which Messages to fetch.
     */
    where?: MessageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Messages to fetch.
     */
    orderBy?: MessageOrderByWithRelationInput | MessageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Messages.
     */
    cursor?: MessageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Messages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Messages.
     */
    skip?: number
    distinct?: MessageScalarFieldEnum | MessageScalarFieldEnum[]
  }

  /**
   * Message create
   */
  export type MessageCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Message
     */
    select?: MessageSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MessageInclude<ExtArgs> | null
    /**
     * The data needed to create a Message.
     */
    data: XOR<MessageCreateInput, MessageUncheckedCreateInput>
  }

  /**
   * Message createMany
   */
  export type MessageCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Messages.
     */
    data: MessageCreateManyInput | MessageCreateManyInput[]
  }

  /**
   * Message createManyAndReturn
   */
  export type MessageCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Message
     */
    select?: MessageSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Messages.
     */
    data: MessageCreateManyInput | MessageCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MessageIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Message update
   */
  export type MessageUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Message
     */
    select?: MessageSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MessageInclude<ExtArgs> | null
    /**
     * The data needed to update a Message.
     */
    data: XOR<MessageUpdateInput, MessageUncheckedUpdateInput>
    /**
     * Choose, which Message to update.
     */
    where: MessageWhereUniqueInput
  }

  /**
   * Message updateMany
   */
  export type MessageUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Messages.
     */
    data: XOR<MessageUpdateManyMutationInput, MessageUncheckedUpdateManyInput>
    /**
     * Filter which Messages to update
     */
    where?: MessageWhereInput
  }

  /**
   * Message upsert
   */
  export type MessageUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Message
     */
    select?: MessageSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MessageInclude<ExtArgs> | null
    /**
     * The filter to search for the Message to update in case it exists.
     */
    where: MessageWhereUniqueInput
    /**
     * In case the Message found by the `where` argument doesn't exist, create a new Message with this data.
     */
    create: XOR<MessageCreateInput, MessageUncheckedCreateInput>
    /**
     * In case the Message was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MessageUpdateInput, MessageUncheckedUpdateInput>
  }

  /**
   * Message delete
   */
  export type MessageDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Message
     */
    select?: MessageSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MessageInclude<ExtArgs> | null
    /**
     * Filter which Message to delete.
     */
    where: MessageWhereUniqueInput
  }

  /**
   * Message deleteMany
   */
  export type MessageDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Messages to delete
     */
    where?: MessageWhereInput
  }

  /**
   * Message without action
   */
  export type MessageDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Message
     */
    select?: MessageSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MessageInclude<ExtArgs> | null
  }


  /**
   * Model AgentLog
   */

  export type AggregateAgentLog = {
    _count: AgentLogCountAggregateOutputType | null
    _min: AgentLogMinAggregateOutputType | null
    _max: AgentLogMaxAggregateOutputType | null
  }

  export type AgentLogMinAggregateOutputType = {
    id: string | null
    agentName: string | null
    level: string | null
    action: string | null
    content: string | null
    traceId: string | null
    createdAt: Date | null
  }

  export type AgentLogMaxAggregateOutputType = {
    id: string | null
    agentName: string | null
    level: string | null
    action: string | null
    content: string | null
    traceId: string | null
    createdAt: Date | null
  }

  export type AgentLogCountAggregateOutputType = {
    id: number
    agentName: number
    level: number
    action: number
    content: number
    traceId: number
    createdAt: number
    _all: number
  }


  export type AgentLogMinAggregateInputType = {
    id?: true
    agentName?: true
    level?: true
    action?: true
    content?: true
    traceId?: true
    createdAt?: true
  }

  export type AgentLogMaxAggregateInputType = {
    id?: true
    agentName?: true
    level?: true
    action?: true
    content?: true
    traceId?: true
    createdAt?: true
  }

  export type AgentLogCountAggregateInputType = {
    id?: true
    agentName?: true
    level?: true
    action?: true
    content?: true
    traceId?: true
    createdAt?: true
    _all?: true
  }

  export type AgentLogAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AgentLog to aggregate.
     */
    where?: AgentLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AgentLogs to fetch.
     */
    orderBy?: AgentLogOrderByWithRelationInput | AgentLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AgentLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AgentLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AgentLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AgentLogs
    **/
    _count?: true | AgentLogCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AgentLogMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AgentLogMaxAggregateInputType
  }

  export type GetAgentLogAggregateType<T extends AgentLogAggregateArgs> = {
        [P in keyof T & keyof AggregateAgentLog]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAgentLog[P]>
      : GetScalarType<T[P], AggregateAgentLog[P]>
  }




  export type AgentLogGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AgentLogWhereInput
    orderBy?: AgentLogOrderByWithAggregationInput | AgentLogOrderByWithAggregationInput[]
    by: AgentLogScalarFieldEnum[] | AgentLogScalarFieldEnum
    having?: AgentLogScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AgentLogCountAggregateInputType | true
    _min?: AgentLogMinAggregateInputType
    _max?: AgentLogMaxAggregateInputType
  }

  export type AgentLogGroupByOutputType = {
    id: string
    agentName: string
    level: string
    action: string
    content: string
    traceId: string | null
    createdAt: Date
    _count: AgentLogCountAggregateOutputType | null
    _min: AgentLogMinAggregateOutputType | null
    _max: AgentLogMaxAggregateOutputType | null
  }

  type GetAgentLogGroupByPayload<T extends AgentLogGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AgentLogGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AgentLogGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AgentLogGroupByOutputType[P]>
            : GetScalarType<T[P], AgentLogGroupByOutputType[P]>
        }
      >
    >


  export type AgentLogSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    agentName?: boolean
    level?: boolean
    action?: boolean
    content?: boolean
    traceId?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["agentLog"]>

  export type AgentLogSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    agentName?: boolean
    level?: boolean
    action?: boolean
    content?: boolean
    traceId?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["agentLog"]>

  export type AgentLogSelectScalar = {
    id?: boolean
    agentName?: boolean
    level?: boolean
    action?: boolean
    content?: boolean
    traceId?: boolean
    createdAt?: boolean
  }


  export type $AgentLogPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AgentLog"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      agentName: string
      level: string
      action: string
      content: string
      traceId: string | null
      createdAt: Date
    }, ExtArgs["result"]["agentLog"]>
    composites: {}
  }

  type AgentLogGetPayload<S extends boolean | null | undefined | AgentLogDefaultArgs> = $Result.GetResult<Prisma.$AgentLogPayload, S>

  type AgentLogCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<AgentLogFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: AgentLogCountAggregateInputType | true
    }

  export interface AgentLogDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AgentLog'], meta: { name: 'AgentLog' } }
    /**
     * Find zero or one AgentLog that matches the filter.
     * @param {AgentLogFindUniqueArgs} args - Arguments to find a AgentLog
     * @example
     * // Get one AgentLog
     * const agentLog = await prisma.agentLog.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AgentLogFindUniqueArgs>(args: SelectSubset<T, AgentLogFindUniqueArgs<ExtArgs>>): Prisma__AgentLogClient<$Result.GetResult<Prisma.$AgentLogPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one AgentLog that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {AgentLogFindUniqueOrThrowArgs} args - Arguments to find a AgentLog
     * @example
     * // Get one AgentLog
     * const agentLog = await prisma.agentLog.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AgentLogFindUniqueOrThrowArgs>(args: SelectSubset<T, AgentLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AgentLogClient<$Result.GetResult<Prisma.$AgentLogPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first AgentLog that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentLogFindFirstArgs} args - Arguments to find a AgentLog
     * @example
     * // Get one AgentLog
     * const agentLog = await prisma.agentLog.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AgentLogFindFirstArgs>(args?: SelectSubset<T, AgentLogFindFirstArgs<ExtArgs>>): Prisma__AgentLogClient<$Result.GetResult<Prisma.$AgentLogPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first AgentLog that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentLogFindFirstOrThrowArgs} args - Arguments to find a AgentLog
     * @example
     * // Get one AgentLog
     * const agentLog = await prisma.agentLog.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AgentLogFindFirstOrThrowArgs>(args?: SelectSubset<T, AgentLogFindFirstOrThrowArgs<ExtArgs>>): Prisma__AgentLogClient<$Result.GetResult<Prisma.$AgentLogPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more AgentLogs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentLogFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AgentLogs
     * const agentLogs = await prisma.agentLog.findMany()
     * 
     * // Get first 10 AgentLogs
     * const agentLogs = await prisma.agentLog.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const agentLogWithIdOnly = await prisma.agentLog.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AgentLogFindManyArgs>(args?: SelectSubset<T, AgentLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AgentLogPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a AgentLog.
     * @param {AgentLogCreateArgs} args - Arguments to create a AgentLog.
     * @example
     * // Create one AgentLog
     * const AgentLog = await prisma.agentLog.create({
     *   data: {
     *     // ... data to create a AgentLog
     *   }
     * })
     * 
     */
    create<T extends AgentLogCreateArgs>(args: SelectSubset<T, AgentLogCreateArgs<ExtArgs>>): Prisma__AgentLogClient<$Result.GetResult<Prisma.$AgentLogPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many AgentLogs.
     * @param {AgentLogCreateManyArgs} args - Arguments to create many AgentLogs.
     * @example
     * // Create many AgentLogs
     * const agentLog = await prisma.agentLog.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AgentLogCreateManyArgs>(args?: SelectSubset<T, AgentLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AgentLogs and returns the data saved in the database.
     * @param {AgentLogCreateManyAndReturnArgs} args - Arguments to create many AgentLogs.
     * @example
     * // Create many AgentLogs
     * const agentLog = await prisma.agentLog.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AgentLogs and only return the `id`
     * const agentLogWithIdOnly = await prisma.agentLog.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AgentLogCreateManyAndReturnArgs>(args?: SelectSubset<T, AgentLogCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AgentLogPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a AgentLog.
     * @param {AgentLogDeleteArgs} args - Arguments to delete one AgentLog.
     * @example
     * // Delete one AgentLog
     * const AgentLog = await prisma.agentLog.delete({
     *   where: {
     *     // ... filter to delete one AgentLog
     *   }
     * })
     * 
     */
    delete<T extends AgentLogDeleteArgs>(args: SelectSubset<T, AgentLogDeleteArgs<ExtArgs>>): Prisma__AgentLogClient<$Result.GetResult<Prisma.$AgentLogPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one AgentLog.
     * @param {AgentLogUpdateArgs} args - Arguments to update one AgentLog.
     * @example
     * // Update one AgentLog
     * const agentLog = await prisma.agentLog.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AgentLogUpdateArgs>(args: SelectSubset<T, AgentLogUpdateArgs<ExtArgs>>): Prisma__AgentLogClient<$Result.GetResult<Prisma.$AgentLogPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more AgentLogs.
     * @param {AgentLogDeleteManyArgs} args - Arguments to filter AgentLogs to delete.
     * @example
     * // Delete a few AgentLogs
     * const { count } = await prisma.agentLog.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AgentLogDeleteManyArgs>(args?: SelectSubset<T, AgentLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AgentLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentLogUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AgentLogs
     * const agentLog = await prisma.agentLog.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AgentLogUpdateManyArgs>(args: SelectSubset<T, AgentLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one AgentLog.
     * @param {AgentLogUpsertArgs} args - Arguments to update or create a AgentLog.
     * @example
     * // Update or create a AgentLog
     * const agentLog = await prisma.agentLog.upsert({
     *   create: {
     *     // ... data to create a AgentLog
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AgentLog we want to update
     *   }
     * })
     */
    upsert<T extends AgentLogUpsertArgs>(args: SelectSubset<T, AgentLogUpsertArgs<ExtArgs>>): Prisma__AgentLogClient<$Result.GetResult<Prisma.$AgentLogPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of AgentLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentLogCountArgs} args - Arguments to filter AgentLogs to count.
     * @example
     * // Count the number of AgentLogs
     * const count = await prisma.agentLog.count({
     *   where: {
     *     // ... the filter for the AgentLogs we want to count
     *   }
     * })
    **/
    count<T extends AgentLogCountArgs>(
      args?: Subset<T, AgentLogCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AgentLogCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AgentLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentLogAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AgentLogAggregateArgs>(args: Subset<T, AgentLogAggregateArgs>): Prisma.PrismaPromise<GetAgentLogAggregateType<T>>

    /**
     * Group by AgentLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentLogGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AgentLogGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AgentLogGroupByArgs['orderBy'] }
        : { orderBy?: AgentLogGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AgentLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAgentLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AgentLog model
   */
  readonly fields: AgentLogFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AgentLog.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AgentLogClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the AgentLog model
   */ 
  interface AgentLogFieldRefs {
    readonly id: FieldRef<"AgentLog", 'String'>
    readonly agentName: FieldRef<"AgentLog", 'String'>
    readonly level: FieldRef<"AgentLog", 'String'>
    readonly action: FieldRef<"AgentLog", 'String'>
    readonly content: FieldRef<"AgentLog", 'String'>
    readonly traceId: FieldRef<"AgentLog", 'String'>
    readonly createdAt: FieldRef<"AgentLog", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AgentLog findUnique
   */
  export type AgentLogFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentLog
     */
    select?: AgentLogSelect<ExtArgs> | null
    /**
     * Filter, which AgentLog to fetch.
     */
    where: AgentLogWhereUniqueInput
  }

  /**
   * AgentLog findUniqueOrThrow
   */
  export type AgentLogFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentLog
     */
    select?: AgentLogSelect<ExtArgs> | null
    /**
     * Filter, which AgentLog to fetch.
     */
    where: AgentLogWhereUniqueInput
  }

  /**
   * AgentLog findFirst
   */
  export type AgentLogFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentLog
     */
    select?: AgentLogSelect<ExtArgs> | null
    /**
     * Filter, which AgentLog to fetch.
     */
    where?: AgentLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AgentLogs to fetch.
     */
    orderBy?: AgentLogOrderByWithRelationInput | AgentLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AgentLogs.
     */
    cursor?: AgentLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AgentLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AgentLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AgentLogs.
     */
    distinct?: AgentLogScalarFieldEnum | AgentLogScalarFieldEnum[]
  }

  /**
   * AgentLog findFirstOrThrow
   */
  export type AgentLogFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentLog
     */
    select?: AgentLogSelect<ExtArgs> | null
    /**
     * Filter, which AgentLog to fetch.
     */
    where?: AgentLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AgentLogs to fetch.
     */
    orderBy?: AgentLogOrderByWithRelationInput | AgentLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AgentLogs.
     */
    cursor?: AgentLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AgentLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AgentLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AgentLogs.
     */
    distinct?: AgentLogScalarFieldEnum | AgentLogScalarFieldEnum[]
  }

  /**
   * AgentLog findMany
   */
  export type AgentLogFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentLog
     */
    select?: AgentLogSelect<ExtArgs> | null
    /**
     * Filter, which AgentLogs to fetch.
     */
    where?: AgentLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AgentLogs to fetch.
     */
    orderBy?: AgentLogOrderByWithRelationInput | AgentLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AgentLogs.
     */
    cursor?: AgentLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AgentLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AgentLogs.
     */
    skip?: number
    distinct?: AgentLogScalarFieldEnum | AgentLogScalarFieldEnum[]
  }

  /**
   * AgentLog create
   */
  export type AgentLogCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentLog
     */
    select?: AgentLogSelect<ExtArgs> | null
    /**
     * The data needed to create a AgentLog.
     */
    data: XOR<AgentLogCreateInput, AgentLogUncheckedCreateInput>
  }

  /**
   * AgentLog createMany
   */
  export type AgentLogCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AgentLogs.
     */
    data: AgentLogCreateManyInput | AgentLogCreateManyInput[]
  }

  /**
   * AgentLog createManyAndReturn
   */
  export type AgentLogCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentLog
     */
    select?: AgentLogSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many AgentLogs.
     */
    data: AgentLogCreateManyInput | AgentLogCreateManyInput[]
  }

  /**
   * AgentLog update
   */
  export type AgentLogUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentLog
     */
    select?: AgentLogSelect<ExtArgs> | null
    /**
     * The data needed to update a AgentLog.
     */
    data: XOR<AgentLogUpdateInput, AgentLogUncheckedUpdateInput>
    /**
     * Choose, which AgentLog to update.
     */
    where: AgentLogWhereUniqueInput
  }

  /**
   * AgentLog updateMany
   */
  export type AgentLogUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AgentLogs.
     */
    data: XOR<AgentLogUpdateManyMutationInput, AgentLogUncheckedUpdateManyInput>
    /**
     * Filter which AgentLogs to update
     */
    where?: AgentLogWhereInput
  }

  /**
   * AgentLog upsert
   */
  export type AgentLogUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentLog
     */
    select?: AgentLogSelect<ExtArgs> | null
    /**
     * The filter to search for the AgentLog to update in case it exists.
     */
    where: AgentLogWhereUniqueInput
    /**
     * In case the AgentLog found by the `where` argument doesn't exist, create a new AgentLog with this data.
     */
    create: XOR<AgentLogCreateInput, AgentLogUncheckedCreateInput>
    /**
     * In case the AgentLog was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AgentLogUpdateInput, AgentLogUncheckedUpdateInput>
  }

  /**
   * AgentLog delete
   */
  export type AgentLogDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentLog
     */
    select?: AgentLogSelect<ExtArgs> | null
    /**
     * Filter which AgentLog to delete.
     */
    where: AgentLogWhereUniqueInput
  }

  /**
   * AgentLog deleteMany
   */
  export type AgentLogDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AgentLogs to delete
     */
    where?: AgentLogWhereInput
  }

  /**
   * AgentLog without action
   */
  export type AgentLogDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentLog
     */
    select?: AgentLogSelect<ExtArgs> | null
  }


  /**
   * Model Memory
   */

  export type AggregateMemory = {
    _count: MemoryCountAggregateOutputType | null
    _min: MemoryMinAggregateOutputType | null
    _max: MemoryMaxAggregateOutputType | null
  }

  export type MemoryMinAggregateOutputType = {
    id: string | null
    agentId: string | null
    key: string | null
    value: string | null
    embedding: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type MemoryMaxAggregateOutputType = {
    id: string | null
    agentId: string | null
    key: string | null
    value: string | null
    embedding: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type MemoryCountAggregateOutputType = {
    id: number
    agentId: number
    key: number
    value: number
    embedding: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type MemoryMinAggregateInputType = {
    id?: true
    agentId?: true
    key?: true
    value?: true
    embedding?: true
    createdAt?: true
    updatedAt?: true
  }

  export type MemoryMaxAggregateInputType = {
    id?: true
    agentId?: true
    key?: true
    value?: true
    embedding?: true
    createdAt?: true
    updatedAt?: true
  }

  export type MemoryCountAggregateInputType = {
    id?: true
    agentId?: true
    key?: true
    value?: true
    embedding?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type MemoryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Memory to aggregate.
     */
    where?: MemoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Memories to fetch.
     */
    orderBy?: MemoryOrderByWithRelationInput | MemoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MemoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Memories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Memories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Memories
    **/
    _count?: true | MemoryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MemoryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MemoryMaxAggregateInputType
  }

  export type GetMemoryAggregateType<T extends MemoryAggregateArgs> = {
        [P in keyof T & keyof AggregateMemory]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMemory[P]>
      : GetScalarType<T[P], AggregateMemory[P]>
  }




  export type MemoryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MemoryWhereInput
    orderBy?: MemoryOrderByWithAggregationInput | MemoryOrderByWithAggregationInput[]
    by: MemoryScalarFieldEnum[] | MemoryScalarFieldEnum
    having?: MemoryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MemoryCountAggregateInputType | true
    _min?: MemoryMinAggregateInputType
    _max?: MemoryMaxAggregateInputType
  }

  export type MemoryGroupByOutputType = {
    id: string
    agentId: string
    key: string
    value: string
    embedding: string | null
    createdAt: Date
    updatedAt: Date
    _count: MemoryCountAggregateOutputType | null
    _min: MemoryMinAggregateOutputType | null
    _max: MemoryMaxAggregateOutputType | null
  }

  type GetMemoryGroupByPayload<T extends MemoryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MemoryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MemoryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MemoryGroupByOutputType[P]>
            : GetScalarType<T[P], MemoryGroupByOutputType[P]>
        }
      >
    >


  export type MemorySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    agentId?: boolean
    key?: boolean
    value?: boolean
    embedding?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["memory"]>

  export type MemorySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    agentId?: boolean
    key?: boolean
    value?: boolean
    embedding?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["memory"]>

  export type MemorySelectScalar = {
    id?: boolean
    agentId?: boolean
    key?: boolean
    value?: boolean
    embedding?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }


  export type $MemoryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Memory"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      agentId: string
      key: string
      value: string
      embedding: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["memory"]>
    composites: {}
  }

  type MemoryGetPayload<S extends boolean | null | undefined | MemoryDefaultArgs> = $Result.GetResult<Prisma.$MemoryPayload, S>

  type MemoryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<MemoryFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: MemoryCountAggregateInputType | true
    }

  export interface MemoryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Memory'], meta: { name: 'Memory' } }
    /**
     * Find zero or one Memory that matches the filter.
     * @param {MemoryFindUniqueArgs} args - Arguments to find a Memory
     * @example
     * // Get one Memory
     * const memory = await prisma.memory.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MemoryFindUniqueArgs>(args: SelectSubset<T, MemoryFindUniqueArgs<ExtArgs>>): Prisma__MemoryClient<$Result.GetResult<Prisma.$MemoryPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Memory that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {MemoryFindUniqueOrThrowArgs} args - Arguments to find a Memory
     * @example
     * // Get one Memory
     * const memory = await prisma.memory.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MemoryFindUniqueOrThrowArgs>(args: SelectSubset<T, MemoryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MemoryClient<$Result.GetResult<Prisma.$MemoryPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Memory that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MemoryFindFirstArgs} args - Arguments to find a Memory
     * @example
     * // Get one Memory
     * const memory = await prisma.memory.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MemoryFindFirstArgs>(args?: SelectSubset<T, MemoryFindFirstArgs<ExtArgs>>): Prisma__MemoryClient<$Result.GetResult<Prisma.$MemoryPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Memory that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MemoryFindFirstOrThrowArgs} args - Arguments to find a Memory
     * @example
     * // Get one Memory
     * const memory = await prisma.memory.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MemoryFindFirstOrThrowArgs>(args?: SelectSubset<T, MemoryFindFirstOrThrowArgs<ExtArgs>>): Prisma__MemoryClient<$Result.GetResult<Prisma.$MemoryPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Memories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MemoryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Memories
     * const memories = await prisma.memory.findMany()
     * 
     * // Get first 10 Memories
     * const memories = await prisma.memory.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const memoryWithIdOnly = await prisma.memory.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MemoryFindManyArgs>(args?: SelectSubset<T, MemoryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MemoryPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Memory.
     * @param {MemoryCreateArgs} args - Arguments to create a Memory.
     * @example
     * // Create one Memory
     * const Memory = await prisma.memory.create({
     *   data: {
     *     // ... data to create a Memory
     *   }
     * })
     * 
     */
    create<T extends MemoryCreateArgs>(args: SelectSubset<T, MemoryCreateArgs<ExtArgs>>): Prisma__MemoryClient<$Result.GetResult<Prisma.$MemoryPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Memories.
     * @param {MemoryCreateManyArgs} args - Arguments to create many Memories.
     * @example
     * // Create many Memories
     * const memory = await prisma.memory.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MemoryCreateManyArgs>(args?: SelectSubset<T, MemoryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Memories and returns the data saved in the database.
     * @param {MemoryCreateManyAndReturnArgs} args - Arguments to create many Memories.
     * @example
     * // Create many Memories
     * const memory = await prisma.memory.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Memories and only return the `id`
     * const memoryWithIdOnly = await prisma.memory.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MemoryCreateManyAndReturnArgs>(args?: SelectSubset<T, MemoryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MemoryPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Memory.
     * @param {MemoryDeleteArgs} args - Arguments to delete one Memory.
     * @example
     * // Delete one Memory
     * const Memory = await prisma.memory.delete({
     *   where: {
     *     // ... filter to delete one Memory
     *   }
     * })
     * 
     */
    delete<T extends MemoryDeleteArgs>(args: SelectSubset<T, MemoryDeleteArgs<ExtArgs>>): Prisma__MemoryClient<$Result.GetResult<Prisma.$MemoryPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Memory.
     * @param {MemoryUpdateArgs} args - Arguments to update one Memory.
     * @example
     * // Update one Memory
     * const memory = await prisma.memory.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MemoryUpdateArgs>(args: SelectSubset<T, MemoryUpdateArgs<ExtArgs>>): Prisma__MemoryClient<$Result.GetResult<Prisma.$MemoryPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Memories.
     * @param {MemoryDeleteManyArgs} args - Arguments to filter Memories to delete.
     * @example
     * // Delete a few Memories
     * const { count } = await prisma.memory.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MemoryDeleteManyArgs>(args?: SelectSubset<T, MemoryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Memories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MemoryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Memories
     * const memory = await prisma.memory.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MemoryUpdateManyArgs>(args: SelectSubset<T, MemoryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Memory.
     * @param {MemoryUpsertArgs} args - Arguments to update or create a Memory.
     * @example
     * // Update or create a Memory
     * const memory = await prisma.memory.upsert({
     *   create: {
     *     // ... data to create a Memory
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Memory we want to update
     *   }
     * })
     */
    upsert<T extends MemoryUpsertArgs>(args: SelectSubset<T, MemoryUpsertArgs<ExtArgs>>): Prisma__MemoryClient<$Result.GetResult<Prisma.$MemoryPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Memories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MemoryCountArgs} args - Arguments to filter Memories to count.
     * @example
     * // Count the number of Memories
     * const count = await prisma.memory.count({
     *   where: {
     *     // ... the filter for the Memories we want to count
     *   }
     * })
    **/
    count<T extends MemoryCountArgs>(
      args?: Subset<T, MemoryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MemoryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Memory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MemoryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MemoryAggregateArgs>(args: Subset<T, MemoryAggregateArgs>): Prisma.PrismaPromise<GetMemoryAggregateType<T>>

    /**
     * Group by Memory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MemoryGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends MemoryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MemoryGroupByArgs['orderBy'] }
        : { orderBy?: MemoryGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, MemoryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMemoryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Memory model
   */
  readonly fields: MemoryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Memory.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MemoryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Memory model
   */ 
  interface MemoryFieldRefs {
    readonly id: FieldRef<"Memory", 'String'>
    readonly agentId: FieldRef<"Memory", 'String'>
    readonly key: FieldRef<"Memory", 'String'>
    readonly value: FieldRef<"Memory", 'String'>
    readonly embedding: FieldRef<"Memory", 'String'>
    readonly createdAt: FieldRef<"Memory", 'DateTime'>
    readonly updatedAt: FieldRef<"Memory", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Memory findUnique
   */
  export type MemoryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Memory
     */
    select?: MemorySelect<ExtArgs> | null
    /**
     * Filter, which Memory to fetch.
     */
    where: MemoryWhereUniqueInput
  }

  /**
   * Memory findUniqueOrThrow
   */
  export type MemoryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Memory
     */
    select?: MemorySelect<ExtArgs> | null
    /**
     * Filter, which Memory to fetch.
     */
    where: MemoryWhereUniqueInput
  }

  /**
   * Memory findFirst
   */
  export type MemoryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Memory
     */
    select?: MemorySelect<ExtArgs> | null
    /**
     * Filter, which Memory to fetch.
     */
    where?: MemoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Memories to fetch.
     */
    orderBy?: MemoryOrderByWithRelationInput | MemoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Memories.
     */
    cursor?: MemoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Memories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Memories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Memories.
     */
    distinct?: MemoryScalarFieldEnum | MemoryScalarFieldEnum[]
  }

  /**
   * Memory findFirstOrThrow
   */
  export type MemoryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Memory
     */
    select?: MemorySelect<ExtArgs> | null
    /**
     * Filter, which Memory to fetch.
     */
    where?: MemoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Memories to fetch.
     */
    orderBy?: MemoryOrderByWithRelationInput | MemoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Memories.
     */
    cursor?: MemoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Memories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Memories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Memories.
     */
    distinct?: MemoryScalarFieldEnum | MemoryScalarFieldEnum[]
  }

  /**
   * Memory findMany
   */
  export type MemoryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Memory
     */
    select?: MemorySelect<ExtArgs> | null
    /**
     * Filter, which Memories to fetch.
     */
    where?: MemoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Memories to fetch.
     */
    orderBy?: MemoryOrderByWithRelationInput | MemoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Memories.
     */
    cursor?: MemoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Memories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Memories.
     */
    skip?: number
    distinct?: MemoryScalarFieldEnum | MemoryScalarFieldEnum[]
  }

  /**
   * Memory create
   */
  export type MemoryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Memory
     */
    select?: MemorySelect<ExtArgs> | null
    /**
     * The data needed to create a Memory.
     */
    data: XOR<MemoryCreateInput, MemoryUncheckedCreateInput>
  }

  /**
   * Memory createMany
   */
  export type MemoryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Memories.
     */
    data: MemoryCreateManyInput | MemoryCreateManyInput[]
  }

  /**
   * Memory createManyAndReturn
   */
  export type MemoryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Memory
     */
    select?: MemorySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Memories.
     */
    data: MemoryCreateManyInput | MemoryCreateManyInput[]
  }

  /**
   * Memory update
   */
  export type MemoryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Memory
     */
    select?: MemorySelect<ExtArgs> | null
    /**
     * The data needed to update a Memory.
     */
    data: XOR<MemoryUpdateInput, MemoryUncheckedUpdateInput>
    /**
     * Choose, which Memory to update.
     */
    where: MemoryWhereUniqueInput
  }

  /**
   * Memory updateMany
   */
  export type MemoryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Memories.
     */
    data: XOR<MemoryUpdateManyMutationInput, MemoryUncheckedUpdateManyInput>
    /**
     * Filter which Memories to update
     */
    where?: MemoryWhereInput
  }

  /**
   * Memory upsert
   */
  export type MemoryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Memory
     */
    select?: MemorySelect<ExtArgs> | null
    /**
     * The filter to search for the Memory to update in case it exists.
     */
    where: MemoryWhereUniqueInput
    /**
     * In case the Memory found by the `where` argument doesn't exist, create a new Memory with this data.
     */
    create: XOR<MemoryCreateInput, MemoryUncheckedCreateInput>
    /**
     * In case the Memory was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MemoryUpdateInput, MemoryUncheckedUpdateInput>
  }

  /**
   * Memory delete
   */
  export type MemoryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Memory
     */
    select?: MemorySelect<ExtArgs> | null
    /**
     * Filter which Memory to delete.
     */
    where: MemoryWhereUniqueInput
  }

  /**
   * Memory deleteMany
   */
  export type MemoryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Memories to delete
     */
    where?: MemoryWhereInput
  }

  /**
   * Memory without action
   */
  export type MemoryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Memory
     */
    select?: MemorySelect<ExtArgs> | null
  }


  /**
   * Model TemplateProject
   */

  export type AggregateTemplateProject = {
    _count: TemplateProjectCountAggregateOutputType | null
    _min: TemplateProjectMinAggregateOutputType | null
    _max: TemplateProjectMaxAggregateOutputType | null
  }

  export type TemplateProjectMinAggregateOutputType = {
    id: string | null
    name: string | null
    repo_url: string | null
    repo_full_name: string | null
    root_dir: string | null
    frontend_type: string | null
    css_tooling: string | null
    build_tool: string | null
    ai_summary: string | null
    ai_tags_json: string | null
    updated_at: Date | null
  }

  export type TemplateProjectMaxAggregateOutputType = {
    id: string | null
    name: string | null
    repo_url: string | null
    repo_full_name: string | null
    root_dir: string | null
    frontend_type: string | null
    css_tooling: string | null
    build_tool: string | null
    ai_summary: string | null
    ai_tags_json: string | null
    updated_at: Date | null
  }

  export type TemplateProjectCountAggregateOutputType = {
    id: number
    name: number
    repo_url: number
    repo_full_name: number
    root_dir: number
    frontend_type: number
    css_tooling: number
    build_tool: number
    ai_summary: number
    ai_tags_json: number
    updated_at: number
    _all: number
  }


  export type TemplateProjectMinAggregateInputType = {
    id?: true
    name?: true
    repo_url?: true
    repo_full_name?: true
    root_dir?: true
    frontend_type?: true
    css_tooling?: true
    build_tool?: true
    ai_summary?: true
    ai_tags_json?: true
    updated_at?: true
  }

  export type TemplateProjectMaxAggregateInputType = {
    id?: true
    name?: true
    repo_url?: true
    repo_full_name?: true
    root_dir?: true
    frontend_type?: true
    css_tooling?: true
    build_tool?: true
    ai_summary?: true
    ai_tags_json?: true
    updated_at?: true
  }

  export type TemplateProjectCountAggregateInputType = {
    id?: true
    name?: true
    repo_url?: true
    repo_full_name?: true
    root_dir?: true
    frontend_type?: true
    css_tooling?: true
    build_tool?: true
    ai_summary?: true
    ai_tags_json?: true
    updated_at?: true
    _all?: true
  }

  export type TemplateProjectAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TemplateProject to aggregate.
     */
    where?: TemplateProjectWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TemplateProjects to fetch.
     */
    orderBy?: TemplateProjectOrderByWithRelationInput | TemplateProjectOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TemplateProjectWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TemplateProjects from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TemplateProjects.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned TemplateProjects
    **/
    _count?: true | TemplateProjectCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TemplateProjectMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TemplateProjectMaxAggregateInputType
  }

  export type GetTemplateProjectAggregateType<T extends TemplateProjectAggregateArgs> = {
        [P in keyof T & keyof AggregateTemplateProject]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTemplateProject[P]>
      : GetScalarType<T[P], AggregateTemplateProject[P]>
  }




  export type TemplateProjectGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TemplateProjectWhereInput
    orderBy?: TemplateProjectOrderByWithAggregationInput | TemplateProjectOrderByWithAggregationInput[]
    by: TemplateProjectScalarFieldEnum[] | TemplateProjectScalarFieldEnum
    having?: TemplateProjectScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TemplateProjectCountAggregateInputType | true
    _min?: TemplateProjectMinAggregateInputType
    _max?: TemplateProjectMaxAggregateInputType
  }

  export type TemplateProjectGroupByOutputType = {
    id: string
    name: string
    repo_url: string
    repo_full_name: string | null
    root_dir: string | null
    frontend_type: string | null
    css_tooling: string | null
    build_tool: string | null
    ai_summary: string | null
    ai_tags_json: string | null
    updated_at: Date
    _count: TemplateProjectCountAggregateOutputType | null
    _min: TemplateProjectMinAggregateOutputType | null
    _max: TemplateProjectMaxAggregateOutputType | null
  }

  type GetTemplateProjectGroupByPayload<T extends TemplateProjectGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TemplateProjectGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TemplateProjectGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TemplateProjectGroupByOutputType[P]>
            : GetScalarType<T[P], TemplateProjectGroupByOutputType[P]>
        }
      >
    >


  export type TemplateProjectSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    repo_url?: boolean
    repo_full_name?: boolean
    root_dir?: boolean
    frontend_type?: boolean
    css_tooling?: boolean
    build_tool?: boolean
    ai_summary?: boolean
    ai_tags_json?: boolean
    updated_at?: boolean
  }, ExtArgs["result"]["templateProject"]>

  export type TemplateProjectSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    repo_url?: boolean
    repo_full_name?: boolean
    root_dir?: boolean
    frontend_type?: boolean
    css_tooling?: boolean
    build_tool?: boolean
    ai_summary?: boolean
    ai_tags_json?: boolean
    updated_at?: boolean
  }, ExtArgs["result"]["templateProject"]>

  export type TemplateProjectSelectScalar = {
    id?: boolean
    name?: boolean
    repo_url?: boolean
    repo_full_name?: boolean
    root_dir?: boolean
    frontend_type?: boolean
    css_tooling?: boolean
    build_tool?: boolean
    ai_summary?: boolean
    ai_tags_json?: boolean
    updated_at?: boolean
  }


  export type $TemplateProjectPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "TemplateProject"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      repo_url: string
      repo_full_name: string | null
      root_dir: string | null
      frontend_type: string | null
      css_tooling: string | null
      build_tool: string | null
      ai_summary: string | null
      ai_tags_json: string | null
      updated_at: Date
    }, ExtArgs["result"]["templateProject"]>
    composites: {}
  }

  type TemplateProjectGetPayload<S extends boolean | null | undefined | TemplateProjectDefaultArgs> = $Result.GetResult<Prisma.$TemplateProjectPayload, S>

  type TemplateProjectCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<TemplateProjectFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: TemplateProjectCountAggregateInputType | true
    }

  export interface TemplateProjectDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['TemplateProject'], meta: { name: 'TemplateProject' } }
    /**
     * Find zero or one TemplateProject that matches the filter.
     * @param {TemplateProjectFindUniqueArgs} args - Arguments to find a TemplateProject
     * @example
     * // Get one TemplateProject
     * const templateProject = await prisma.templateProject.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TemplateProjectFindUniqueArgs>(args: SelectSubset<T, TemplateProjectFindUniqueArgs<ExtArgs>>): Prisma__TemplateProjectClient<$Result.GetResult<Prisma.$TemplateProjectPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one TemplateProject that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {TemplateProjectFindUniqueOrThrowArgs} args - Arguments to find a TemplateProject
     * @example
     * // Get one TemplateProject
     * const templateProject = await prisma.templateProject.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TemplateProjectFindUniqueOrThrowArgs>(args: SelectSubset<T, TemplateProjectFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TemplateProjectClient<$Result.GetResult<Prisma.$TemplateProjectPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first TemplateProject that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TemplateProjectFindFirstArgs} args - Arguments to find a TemplateProject
     * @example
     * // Get one TemplateProject
     * const templateProject = await prisma.templateProject.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TemplateProjectFindFirstArgs>(args?: SelectSubset<T, TemplateProjectFindFirstArgs<ExtArgs>>): Prisma__TemplateProjectClient<$Result.GetResult<Prisma.$TemplateProjectPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first TemplateProject that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TemplateProjectFindFirstOrThrowArgs} args - Arguments to find a TemplateProject
     * @example
     * // Get one TemplateProject
     * const templateProject = await prisma.templateProject.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TemplateProjectFindFirstOrThrowArgs>(args?: SelectSubset<T, TemplateProjectFindFirstOrThrowArgs<ExtArgs>>): Prisma__TemplateProjectClient<$Result.GetResult<Prisma.$TemplateProjectPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more TemplateProjects that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TemplateProjectFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TemplateProjects
     * const templateProjects = await prisma.templateProject.findMany()
     * 
     * // Get first 10 TemplateProjects
     * const templateProjects = await prisma.templateProject.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const templateProjectWithIdOnly = await prisma.templateProject.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TemplateProjectFindManyArgs>(args?: SelectSubset<T, TemplateProjectFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TemplateProjectPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a TemplateProject.
     * @param {TemplateProjectCreateArgs} args - Arguments to create a TemplateProject.
     * @example
     * // Create one TemplateProject
     * const TemplateProject = await prisma.templateProject.create({
     *   data: {
     *     // ... data to create a TemplateProject
     *   }
     * })
     * 
     */
    create<T extends TemplateProjectCreateArgs>(args: SelectSubset<T, TemplateProjectCreateArgs<ExtArgs>>): Prisma__TemplateProjectClient<$Result.GetResult<Prisma.$TemplateProjectPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many TemplateProjects.
     * @param {TemplateProjectCreateManyArgs} args - Arguments to create many TemplateProjects.
     * @example
     * // Create many TemplateProjects
     * const templateProject = await prisma.templateProject.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TemplateProjectCreateManyArgs>(args?: SelectSubset<T, TemplateProjectCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many TemplateProjects and returns the data saved in the database.
     * @param {TemplateProjectCreateManyAndReturnArgs} args - Arguments to create many TemplateProjects.
     * @example
     * // Create many TemplateProjects
     * const templateProject = await prisma.templateProject.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many TemplateProjects and only return the `id`
     * const templateProjectWithIdOnly = await prisma.templateProject.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TemplateProjectCreateManyAndReturnArgs>(args?: SelectSubset<T, TemplateProjectCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TemplateProjectPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a TemplateProject.
     * @param {TemplateProjectDeleteArgs} args - Arguments to delete one TemplateProject.
     * @example
     * // Delete one TemplateProject
     * const TemplateProject = await prisma.templateProject.delete({
     *   where: {
     *     // ... filter to delete one TemplateProject
     *   }
     * })
     * 
     */
    delete<T extends TemplateProjectDeleteArgs>(args: SelectSubset<T, TemplateProjectDeleteArgs<ExtArgs>>): Prisma__TemplateProjectClient<$Result.GetResult<Prisma.$TemplateProjectPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one TemplateProject.
     * @param {TemplateProjectUpdateArgs} args - Arguments to update one TemplateProject.
     * @example
     * // Update one TemplateProject
     * const templateProject = await prisma.templateProject.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TemplateProjectUpdateArgs>(args: SelectSubset<T, TemplateProjectUpdateArgs<ExtArgs>>): Prisma__TemplateProjectClient<$Result.GetResult<Prisma.$TemplateProjectPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more TemplateProjects.
     * @param {TemplateProjectDeleteManyArgs} args - Arguments to filter TemplateProjects to delete.
     * @example
     * // Delete a few TemplateProjects
     * const { count } = await prisma.templateProject.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TemplateProjectDeleteManyArgs>(args?: SelectSubset<T, TemplateProjectDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TemplateProjects.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TemplateProjectUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TemplateProjects
     * const templateProject = await prisma.templateProject.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TemplateProjectUpdateManyArgs>(args: SelectSubset<T, TemplateProjectUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one TemplateProject.
     * @param {TemplateProjectUpsertArgs} args - Arguments to update or create a TemplateProject.
     * @example
     * // Update or create a TemplateProject
     * const templateProject = await prisma.templateProject.upsert({
     *   create: {
     *     // ... data to create a TemplateProject
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TemplateProject we want to update
     *   }
     * })
     */
    upsert<T extends TemplateProjectUpsertArgs>(args: SelectSubset<T, TemplateProjectUpsertArgs<ExtArgs>>): Prisma__TemplateProjectClient<$Result.GetResult<Prisma.$TemplateProjectPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of TemplateProjects.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TemplateProjectCountArgs} args - Arguments to filter TemplateProjects to count.
     * @example
     * // Count the number of TemplateProjects
     * const count = await prisma.templateProject.count({
     *   where: {
     *     // ... the filter for the TemplateProjects we want to count
     *   }
     * })
    **/
    count<T extends TemplateProjectCountArgs>(
      args?: Subset<T, TemplateProjectCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TemplateProjectCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a TemplateProject.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TemplateProjectAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TemplateProjectAggregateArgs>(args: Subset<T, TemplateProjectAggregateArgs>): Prisma.PrismaPromise<GetTemplateProjectAggregateType<T>>

    /**
     * Group by TemplateProject.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TemplateProjectGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TemplateProjectGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TemplateProjectGroupByArgs['orderBy'] }
        : { orderBy?: TemplateProjectGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TemplateProjectGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTemplateProjectGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the TemplateProject model
   */
  readonly fields: TemplateProjectFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for TemplateProject.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TemplateProjectClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the TemplateProject model
   */ 
  interface TemplateProjectFieldRefs {
    readonly id: FieldRef<"TemplateProject", 'String'>
    readonly name: FieldRef<"TemplateProject", 'String'>
    readonly repo_url: FieldRef<"TemplateProject", 'String'>
    readonly repo_full_name: FieldRef<"TemplateProject", 'String'>
    readonly root_dir: FieldRef<"TemplateProject", 'String'>
    readonly frontend_type: FieldRef<"TemplateProject", 'String'>
    readonly css_tooling: FieldRef<"TemplateProject", 'String'>
    readonly build_tool: FieldRef<"TemplateProject", 'String'>
    readonly ai_summary: FieldRef<"TemplateProject", 'String'>
    readonly ai_tags_json: FieldRef<"TemplateProject", 'String'>
    readonly updated_at: FieldRef<"TemplateProject", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * TemplateProject findUnique
   */
  export type TemplateProjectFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TemplateProject
     */
    select?: TemplateProjectSelect<ExtArgs> | null
    /**
     * Filter, which TemplateProject to fetch.
     */
    where: TemplateProjectWhereUniqueInput
  }

  /**
   * TemplateProject findUniqueOrThrow
   */
  export type TemplateProjectFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TemplateProject
     */
    select?: TemplateProjectSelect<ExtArgs> | null
    /**
     * Filter, which TemplateProject to fetch.
     */
    where: TemplateProjectWhereUniqueInput
  }

  /**
   * TemplateProject findFirst
   */
  export type TemplateProjectFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TemplateProject
     */
    select?: TemplateProjectSelect<ExtArgs> | null
    /**
     * Filter, which TemplateProject to fetch.
     */
    where?: TemplateProjectWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TemplateProjects to fetch.
     */
    orderBy?: TemplateProjectOrderByWithRelationInput | TemplateProjectOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TemplateProjects.
     */
    cursor?: TemplateProjectWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TemplateProjects from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TemplateProjects.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TemplateProjects.
     */
    distinct?: TemplateProjectScalarFieldEnum | TemplateProjectScalarFieldEnum[]
  }

  /**
   * TemplateProject findFirstOrThrow
   */
  export type TemplateProjectFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TemplateProject
     */
    select?: TemplateProjectSelect<ExtArgs> | null
    /**
     * Filter, which TemplateProject to fetch.
     */
    where?: TemplateProjectWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TemplateProjects to fetch.
     */
    orderBy?: TemplateProjectOrderByWithRelationInput | TemplateProjectOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TemplateProjects.
     */
    cursor?: TemplateProjectWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TemplateProjects from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TemplateProjects.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TemplateProjects.
     */
    distinct?: TemplateProjectScalarFieldEnum | TemplateProjectScalarFieldEnum[]
  }

  /**
   * TemplateProject findMany
   */
  export type TemplateProjectFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TemplateProject
     */
    select?: TemplateProjectSelect<ExtArgs> | null
    /**
     * Filter, which TemplateProjects to fetch.
     */
    where?: TemplateProjectWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TemplateProjects to fetch.
     */
    orderBy?: TemplateProjectOrderByWithRelationInput | TemplateProjectOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing TemplateProjects.
     */
    cursor?: TemplateProjectWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TemplateProjects from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TemplateProjects.
     */
    skip?: number
    distinct?: TemplateProjectScalarFieldEnum | TemplateProjectScalarFieldEnum[]
  }

  /**
   * TemplateProject create
   */
  export type TemplateProjectCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TemplateProject
     */
    select?: TemplateProjectSelect<ExtArgs> | null
    /**
     * The data needed to create a TemplateProject.
     */
    data: XOR<TemplateProjectCreateInput, TemplateProjectUncheckedCreateInput>
  }

  /**
   * TemplateProject createMany
   */
  export type TemplateProjectCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many TemplateProjects.
     */
    data: TemplateProjectCreateManyInput | TemplateProjectCreateManyInput[]
  }

  /**
   * TemplateProject createManyAndReturn
   */
  export type TemplateProjectCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TemplateProject
     */
    select?: TemplateProjectSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many TemplateProjects.
     */
    data: TemplateProjectCreateManyInput | TemplateProjectCreateManyInput[]
  }

  /**
   * TemplateProject update
   */
  export type TemplateProjectUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TemplateProject
     */
    select?: TemplateProjectSelect<ExtArgs> | null
    /**
     * The data needed to update a TemplateProject.
     */
    data: XOR<TemplateProjectUpdateInput, TemplateProjectUncheckedUpdateInput>
    /**
     * Choose, which TemplateProject to update.
     */
    where: TemplateProjectWhereUniqueInput
  }

  /**
   * TemplateProject updateMany
   */
  export type TemplateProjectUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update TemplateProjects.
     */
    data: XOR<TemplateProjectUpdateManyMutationInput, TemplateProjectUncheckedUpdateManyInput>
    /**
     * Filter which TemplateProjects to update
     */
    where?: TemplateProjectWhereInput
  }

  /**
   * TemplateProject upsert
   */
  export type TemplateProjectUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TemplateProject
     */
    select?: TemplateProjectSelect<ExtArgs> | null
    /**
     * The filter to search for the TemplateProject to update in case it exists.
     */
    where: TemplateProjectWhereUniqueInput
    /**
     * In case the TemplateProject found by the `where` argument doesn't exist, create a new TemplateProject with this data.
     */
    create: XOR<TemplateProjectCreateInput, TemplateProjectUncheckedCreateInput>
    /**
     * In case the TemplateProject was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TemplateProjectUpdateInput, TemplateProjectUncheckedUpdateInput>
  }

  /**
   * TemplateProject delete
   */
  export type TemplateProjectDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TemplateProject
     */
    select?: TemplateProjectSelect<ExtArgs> | null
    /**
     * Filter which TemplateProject to delete.
     */
    where: TemplateProjectWhereUniqueInput
  }

  /**
   * TemplateProject deleteMany
   */
  export type TemplateProjectDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TemplateProjects to delete
     */
    where?: TemplateProjectWhereInput
  }

  /**
   * TemplateProject without action
   */
  export type TemplateProjectDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TemplateProject
     */
    select?: TemplateProjectSelect<ExtArgs> | null
  }


  /**
   * Model AnalyzerRun
   */

  export type AggregateAnalyzerRun = {
    _count: AnalyzerRunCountAggregateOutputType | null
    _min: AnalyzerRunMinAggregateOutputType | null
    _max: AnalyzerRunMaxAggregateOutputType | null
  }

  export type AnalyzerRunMinAggregateOutputType = {
    id: string | null
    project_id: string | null
    status: string | null
    model_name: string | null
    started_at: Date | null
    completed_at: Date | null
  }

  export type AnalyzerRunMaxAggregateOutputType = {
    id: string | null
    project_id: string | null
    status: string | null
    model_name: string | null
    started_at: Date | null
    completed_at: Date | null
  }

  export type AnalyzerRunCountAggregateOutputType = {
    id: number
    project_id: number
    status: number
    model_name: number
    started_at: number
    completed_at: number
    _all: number
  }


  export type AnalyzerRunMinAggregateInputType = {
    id?: true
    project_id?: true
    status?: true
    model_name?: true
    started_at?: true
    completed_at?: true
  }

  export type AnalyzerRunMaxAggregateInputType = {
    id?: true
    project_id?: true
    status?: true
    model_name?: true
    started_at?: true
    completed_at?: true
  }

  export type AnalyzerRunCountAggregateInputType = {
    id?: true
    project_id?: true
    status?: true
    model_name?: true
    started_at?: true
    completed_at?: true
    _all?: true
  }

  export type AnalyzerRunAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AnalyzerRun to aggregate.
     */
    where?: AnalyzerRunWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AnalyzerRuns to fetch.
     */
    orderBy?: AnalyzerRunOrderByWithRelationInput | AnalyzerRunOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AnalyzerRunWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AnalyzerRuns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AnalyzerRuns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AnalyzerRuns
    **/
    _count?: true | AnalyzerRunCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AnalyzerRunMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AnalyzerRunMaxAggregateInputType
  }

  export type GetAnalyzerRunAggregateType<T extends AnalyzerRunAggregateArgs> = {
        [P in keyof T & keyof AggregateAnalyzerRun]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAnalyzerRun[P]>
      : GetScalarType<T[P], AggregateAnalyzerRun[P]>
  }




  export type AnalyzerRunGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AnalyzerRunWhereInput
    orderBy?: AnalyzerRunOrderByWithAggregationInput | AnalyzerRunOrderByWithAggregationInput[]
    by: AnalyzerRunScalarFieldEnum[] | AnalyzerRunScalarFieldEnum
    having?: AnalyzerRunScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AnalyzerRunCountAggregateInputType | true
    _min?: AnalyzerRunMinAggregateInputType
    _max?: AnalyzerRunMaxAggregateInputType
  }

  export type AnalyzerRunGroupByOutputType = {
    id: string
    project_id: string
    status: string
    model_name: string | null
    started_at: Date
    completed_at: Date | null
    _count: AnalyzerRunCountAggregateOutputType | null
    _min: AnalyzerRunMinAggregateOutputType | null
    _max: AnalyzerRunMaxAggregateOutputType | null
  }

  type GetAnalyzerRunGroupByPayload<T extends AnalyzerRunGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AnalyzerRunGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AnalyzerRunGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AnalyzerRunGroupByOutputType[P]>
            : GetScalarType<T[P], AnalyzerRunGroupByOutputType[P]>
        }
      >
    >


  export type AnalyzerRunSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    project_id?: boolean
    status?: boolean
    model_name?: boolean
    started_at?: boolean
    completed_at?: boolean
  }, ExtArgs["result"]["analyzerRun"]>

  export type AnalyzerRunSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    project_id?: boolean
    status?: boolean
    model_name?: boolean
    started_at?: boolean
    completed_at?: boolean
  }, ExtArgs["result"]["analyzerRun"]>

  export type AnalyzerRunSelectScalar = {
    id?: boolean
    project_id?: boolean
    status?: boolean
    model_name?: boolean
    started_at?: boolean
    completed_at?: boolean
  }


  export type $AnalyzerRunPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AnalyzerRun"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      project_id: string
      status: string
      model_name: string | null
      started_at: Date
      completed_at: Date | null
    }, ExtArgs["result"]["analyzerRun"]>
    composites: {}
  }

  type AnalyzerRunGetPayload<S extends boolean | null | undefined | AnalyzerRunDefaultArgs> = $Result.GetResult<Prisma.$AnalyzerRunPayload, S>

  type AnalyzerRunCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<AnalyzerRunFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: AnalyzerRunCountAggregateInputType | true
    }

  export interface AnalyzerRunDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AnalyzerRun'], meta: { name: 'AnalyzerRun' } }
    /**
     * Find zero or one AnalyzerRun that matches the filter.
     * @param {AnalyzerRunFindUniqueArgs} args - Arguments to find a AnalyzerRun
     * @example
     * // Get one AnalyzerRun
     * const analyzerRun = await prisma.analyzerRun.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AnalyzerRunFindUniqueArgs>(args: SelectSubset<T, AnalyzerRunFindUniqueArgs<ExtArgs>>): Prisma__AnalyzerRunClient<$Result.GetResult<Prisma.$AnalyzerRunPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one AnalyzerRun that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {AnalyzerRunFindUniqueOrThrowArgs} args - Arguments to find a AnalyzerRun
     * @example
     * // Get one AnalyzerRun
     * const analyzerRun = await prisma.analyzerRun.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AnalyzerRunFindUniqueOrThrowArgs>(args: SelectSubset<T, AnalyzerRunFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AnalyzerRunClient<$Result.GetResult<Prisma.$AnalyzerRunPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first AnalyzerRun that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalyzerRunFindFirstArgs} args - Arguments to find a AnalyzerRun
     * @example
     * // Get one AnalyzerRun
     * const analyzerRun = await prisma.analyzerRun.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AnalyzerRunFindFirstArgs>(args?: SelectSubset<T, AnalyzerRunFindFirstArgs<ExtArgs>>): Prisma__AnalyzerRunClient<$Result.GetResult<Prisma.$AnalyzerRunPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first AnalyzerRun that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalyzerRunFindFirstOrThrowArgs} args - Arguments to find a AnalyzerRun
     * @example
     * // Get one AnalyzerRun
     * const analyzerRun = await prisma.analyzerRun.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AnalyzerRunFindFirstOrThrowArgs>(args?: SelectSubset<T, AnalyzerRunFindFirstOrThrowArgs<ExtArgs>>): Prisma__AnalyzerRunClient<$Result.GetResult<Prisma.$AnalyzerRunPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more AnalyzerRuns that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalyzerRunFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AnalyzerRuns
     * const analyzerRuns = await prisma.analyzerRun.findMany()
     * 
     * // Get first 10 AnalyzerRuns
     * const analyzerRuns = await prisma.analyzerRun.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const analyzerRunWithIdOnly = await prisma.analyzerRun.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AnalyzerRunFindManyArgs>(args?: SelectSubset<T, AnalyzerRunFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnalyzerRunPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a AnalyzerRun.
     * @param {AnalyzerRunCreateArgs} args - Arguments to create a AnalyzerRun.
     * @example
     * // Create one AnalyzerRun
     * const AnalyzerRun = await prisma.analyzerRun.create({
     *   data: {
     *     // ... data to create a AnalyzerRun
     *   }
     * })
     * 
     */
    create<T extends AnalyzerRunCreateArgs>(args: SelectSubset<T, AnalyzerRunCreateArgs<ExtArgs>>): Prisma__AnalyzerRunClient<$Result.GetResult<Prisma.$AnalyzerRunPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many AnalyzerRuns.
     * @param {AnalyzerRunCreateManyArgs} args - Arguments to create many AnalyzerRuns.
     * @example
     * // Create many AnalyzerRuns
     * const analyzerRun = await prisma.analyzerRun.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AnalyzerRunCreateManyArgs>(args?: SelectSubset<T, AnalyzerRunCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AnalyzerRuns and returns the data saved in the database.
     * @param {AnalyzerRunCreateManyAndReturnArgs} args - Arguments to create many AnalyzerRuns.
     * @example
     * // Create many AnalyzerRuns
     * const analyzerRun = await prisma.analyzerRun.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AnalyzerRuns and only return the `id`
     * const analyzerRunWithIdOnly = await prisma.analyzerRun.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AnalyzerRunCreateManyAndReturnArgs>(args?: SelectSubset<T, AnalyzerRunCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnalyzerRunPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a AnalyzerRun.
     * @param {AnalyzerRunDeleteArgs} args - Arguments to delete one AnalyzerRun.
     * @example
     * // Delete one AnalyzerRun
     * const AnalyzerRun = await prisma.analyzerRun.delete({
     *   where: {
     *     // ... filter to delete one AnalyzerRun
     *   }
     * })
     * 
     */
    delete<T extends AnalyzerRunDeleteArgs>(args: SelectSubset<T, AnalyzerRunDeleteArgs<ExtArgs>>): Prisma__AnalyzerRunClient<$Result.GetResult<Prisma.$AnalyzerRunPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one AnalyzerRun.
     * @param {AnalyzerRunUpdateArgs} args - Arguments to update one AnalyzerRun.
     * @example
     * // Update one AnalyzerRun
     * const analyzerRun = await prisma.analyzerRun.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AnalyzerRunUpdateArgs>(args: SelectSubset<T, AnalyzerRunUpdateArgs<ExtArgs>>): Prisma__AnalyzerRunClient<$Result.GetResult<Prisma.$AnalyzerRunPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more AnalyzerRuns.
     * @param {AnalyzerRunDeleteManyArgs} args - Arguments to filter AnalyzerRuns to delete.
     * @example
     * // Delete a few AnalyzerRuns
     * const { count } = await prisma.analyzerRun.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AnalyzerRunDeleteManyArgs>(args?: SelectSubset<T, AnalyzerRunDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AnalyzerRuns.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalyzerRunUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AnalyzerRuns
     * const analyzerRun = await prisma.analyzerRun.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AnalyzerRunUpdateManyArgs>(args: SelectSubset<T, AnalyzerRunUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one AnalyzerRun.
     * @param {AnalyzerRunUpsertArgs} args - Arguments to update or create a AnalyzerRun.
     * @example
     * // Update or create a AnalyzerRun
     * const analyzerRun = await prisma.analyzerRun.upsert({
     *   create: {
     *     // ... data to create a AnalyzerRun
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AnalyzerRun we want to update
     *   }
     * })
     */
    upsert<T extends AnalyzerRunUpsertArgs>(args: SelectSubset<T, AnalyzerRunUpsertArgs<ExtArgs>>): Prisma__AnalyzerRunClient<$Result.GetResult<Prisma.$AnalyzerRunPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of AnalyzerRuns.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalyzerRunCountArgs} args - Arguments to filter AnalyzerRuns to count.
     * @example
     * // Count the number of AnalyzerRuns
     * const count = await prisma.analyzerRun.count({
     *   where: {
     *     // ... the filter for the AnalyzerRuns we want to count
     *   }
     * })
    **/
    count<T extends AnalyzerRunCountArgs>(
      args?: Subset<T, AnalyzerRunCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AnalyzerRunCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AnalyzerRun.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalyzerRunAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AnalyzerRunAggregateArgs>(args: Subset<T, AnalyzerRunAggregateArgs>): Prisma.PrismaPromise<GetAnalyzerRunAggregateType<T>>

    /**
     * Group by AnalyzerRun.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalyzerRunGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AnalyzerRunGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AnalyzerRunGroupByArgs['orderBy'] }
        : { orderBy?: AnalyzerRunGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AnalyzerRunGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAnalyzerRunGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AnalyzerRun model
   */
  readonly fields: AnalyzerRunFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AnalyzerRun.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AnalyzerRunClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the AnalyzerRun model
   */ 
  interface AnalyzerRunFieldRefs {
    readonly id: FieldRef<"AnalyzerRun", 'String'>
    readonly project_id: FieldRef<"AnalyzerRun", 'String'>
    readonly status: FieldRef<"AnalyzerRun", 'String'>
    readonly model_name: FieldRef<"AnalyzerRun", 'String'>
    readonly started_at: FieldRef<"AnalyzerRun", 'DateTime'>
    readonly completed_at: FieldRef<"AnalyzerRun", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AnalyzerRun findUnique
   */
  export type AnalyzerRunFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalyzerRun
     */
    select?: AnalyzerRunSelect<ExtArgs> | null
    /**
     * Filter, which AnalyzerRun to fetch.
     */
    where: AnalyzerRunWhereUniqueInput
  }

  /**
   * AnalyzerRun findUniqueOrThrow
   */
  export type AnalyzerRunFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalyzerRun
     */
    select?: AnalyzerRunSelect<ExtArgs> | null
    /**
     * Filter, which AnalyzerRun to fetch.
     */
    where: AnalyzerRunWhereUniqueInput
  }

  /**
   * AnalyzerRun findFirst
   */
  export type AnalyzerRunFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalyzerRun
     */
    select?: AnalyzerRunSelect<ExtArgs> | null
    /**
     * Filter, which AnalyzerRun to fetch.
     */
    where?: AnalyzerRunWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AnalyzerRuns to fetch.
     */
    orderBy?: AnalyzerRunOrderByWithRelationInput | AnalyzerRunOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AnalyzerRuns.
     */
    cursor?: AnalyzerRunWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AnalyzerRuns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AnalyzerRuns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AnalyzerRuns.
     */
    distinct?: AnalyzerRunScalarFieldEnum | AnalyzerRunScalarFieldEnum[]
  }

  /**
   * AnalyzerRun findFirstOrThrow
   */
  export type AnalyzerRunFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalyzerRun
     */
    select?: AnalyzerRunSelect<ExtArgs> | null
    /**
     * Filter, which AnalyzerRun to fetch.
     */
    where?: AnalyzerRunWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AnalyzerRuns to fetch.
     */
    orderBy?: AnalyzerRunOrderByWithRelationInput | AnalyzerRunOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AnalyzerRuns.
     */
    cursor?: AnalyzerRunWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AnalyzerRuns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AnalyzerRuns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AnalyzerRuns.
     */
    distinct?: AnalyzerRunScalarFieldEnum | AnalyzerRunScalarFieldEnum[]
  }

  /**
   * AnalyzerRun findMany
   */
  export type AnalyzerRunFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalyzerRun
     */
    select?: AnalyzerRunSelect<ExtArgs> | null
    /**
     * Filter, which AnalyzerRuns to fetch.
     */
    where?: AnalyzerRunWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AnalyzerRuns to fetch.
     */
    orderBy?: AnalyzerRunOrderByWithRelationInput | AnalyzerRunOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AnalyzerRuns.
     */
    cursor?: AnalyzerRunWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AnalyzerRuns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AnalyzerRuns.
     */
    skip?: number
    distinct?: AnalyzerRunScalarFieldEnum | AnalyzerRunScalarFieldEnum[]
  }

  /**
   * AnalyzerRun create
   */
  export type AnalyzerRunCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalyzerRun
     */
    select?: AnalyzerRunSelect<ExtArgs> | null
    /**
     * The data needed to create a AnalyzerRun.
     */
    data: XOR<AnalyzerRunCreateInput, AnalyzerRunUncheckedCreateInput>
  }

  /**
   * AnalyzerRun createMany
   */
  export type AnalyzerRunCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AnalyzerRuns.
     */
    data: AnalyzerRunCreateManyInput | AnalyzerRunCreateManyInput[]
  }

  /**
   * AnalyzerRun createManyAndReturn
   */
  export type AnalyzerRunCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalyzerRun
     */
    select?: AnalyzerRunSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many AnalyzerRuns.
     */
    data: AnalyzerRunCreateManyInput | AnalyzerRunCreateManyInput[]
  }

  /**
   * AnalyzerRun update
   */
  export type AnalyzerRunUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalyzerRun
     */
    select?: AnalyzerRunSelect<ExtArgs> | null
    /**
     * The data needed to update a AnalyzerRun.
     */
    data: XOR<AnalyzerRunUpdateInput, AnalyzerRunUncheckedUpdateInput>
    /**
     * Choose, which AnalyzerRun to update.
     */
    where: AnalyzerRunWhereUniqueInput
  }

  /**
   * AnalyzerRun updateMany
   */
  export type AnalyzerRunUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AnalyzerRuns.
     */
    data: XOR<AnalyzerRunUpdateManyMutationInput, AnalyzerRunUncheckedUpdateManyInput>
    /**
     * Filter which AnalyzerRuns to update
     */
    where?: AnalyzerRunWhereInput
  }

  /**
   * AnalyzerRun upsert
   */
  export type AnalyzerRunUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalyzerRun
     */
    select?: AnalyzerRunSelect<ExtArgs> | null
    /**
     * The filter to search for the AnalyzerRun to update in case it exists.
     */
    where: AnalyzerRunWhereUniqueInput
    /**
     * In case the AnalyzerRun found by the `where` argument doesn't exist, create a new AnalyzerRun with this data.
     */
    create: XOR<AnalyzerRunCreateInput, AnalyzerRunUncheckedCreateInput>
    /**
     * In case the AnalyzerRun was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AnalyzerRunUpdateInput, AnalyzerRunUncheckedUpdateInput>
  }

  /**
   * AnalyzerRun delete
   */
  export type AnalyzerRunDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalyzerRun
     */
    select?: AnalyzerRunSelect<ExtArgs> | null
    /**
     * Filter which AnalyzerRun to delete.
     */
    where: AnalyzerRunWhereUniqueInput
  }

  /**
   * AnalyzerRun deleteMany
   */
  export type AnalyzerRunDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AnalyzerRuns to delete
     */
    where?: AnalyzerRunWhereInput
  }

  /**
   * AnalyzerRun without action
   */
  export type AnalyzerRunDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalyzerRun
     */
    select?: AnalyzerRunSelect<ExtArgs> | null
  }


  /**
   * Model Detection
   */

  export type AggregateDetection = {
    _count: DetectionCountAggregateOutputType | null
    _avg: DetectionAvgAggregateOutputType | null
    _sum: DetectionSumAggregateOutputType | null
    _min: DetectionMinAggregateOutputType | null
    _max: DetectionMaxAggregateOutputType | null
  }

  export type DetectionAvgAggregateOutputType = {
    confidence: number | null
  }

  export type DetectionSumAggregateOutputType = {
    confidence: number | null
  }

  export type DetectionMinAggregateOutputType = {
    id: string | null
    run_id: string | null
    type: string | null
    name: string | null
    confidence: number | null
  }

  export type DetectionMaxAggregateOutputType = {
    id: string | null
    run_id: string | null
    type: string | null
    name: string | null
    confidence: number | null
  }

  export type DetectionCountAggregateOutputType = {
    id: number
    run_id: number
    type: number
    name: number
    confidence: number
    _all: number
  }


  export type DetectionAvgAggregateInputType = {
    confidence?: true
  }

  export type DetectionSumAggregateInputType = {
    confidence?: true
  }

  export type DetectionMinAggregateInputType = {
    id?: true
    run_id?: true
    type?: true
    name?: true
    confidence?: true
  }

  export type DetectionMaxAggregateInputType = {
    id?: true
    run_id?: true
    type?: true
    name?: true
    confidence?: true
  }

  export type DetectionCountAggregateInputType = {
    id?: true
    run_id?: true
    type?: true
    name?: true
    confidence?: true
    _all?: true
  }

  export type DetectionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Detection to aggregate.
     */
    where?: DetectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Detections to fetch.
     */
    orderBy?: DetectionOrderByWithRelationInput | DetectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DetectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Detections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Detections.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Detections
    **/
    _count?: true | DetectionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: DetectionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: DetectionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DetectionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DetectionMaxAggregateInputType
  }

  export type GetDetectionAggregateType<T extends DetectionAggregateArgs> = {
        [P in keyof T & keyof AggregateDetection]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDetection[P]>
      : GetScalarType<T[P], AggregateDetection[P]>
  }




  export type DetectionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DetectionWhereInput
    orderBy?: DetectionOrderByWithAggregationInput | DetectionOrderByWithAggregationInput[]
    by: DetectionScalarFieldEnum[] | DetectionScalarFieldEnum
    having?: DetectionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DetectionCountAggregateInputType | true
    _avg?: DetectionAvgAggregateInputType
    _sum?: DetectionSumAggregateInputType
    _min?: DetectionMinAggregateInputType
    _max?: DetectionMaxAggregateInputType
  }

  export type DetectionGroupByOutputType = {
    id: string
    run_id: string
    type: string
    name: string
    confidence: number
    _count: DetectionCountAggregateOutputType | null
    _avg: DetectionAvgAggregateOutputType | null
    _sum: DetectionSumAggregateOutputType | null
    _min: DetectionMinAggregateOutputType | null
    _max: DetectionMaxAggregateOutputType | null
  }

  type GetDetectionGroupByPayload<T extends DetectionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DetectionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DetectionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DetectionGroupByOutputType[P]>
            : GetScalarType<T[P], DetectionGroupByOutputType[P]>
        }
      >
    >


  export type DetectionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    run_id?: boolean
    type?: boolean
    name?: boolean
    confidence?: boolean
  }, ExtArgs["result"]["detection"]>

  export type DetectionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    run_id?: boolean
    type?: boolean
    name?: boolean
    confidence?: boolean
  }, ExtArgs["result"]["detection"]>

  export type DetectionSelectScalar = {
    id?: boolean
    run_id?: boolean
    type?: boolean
    name?: boolean
    confidence?: boolean
  }


  export type $DetectionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Detection"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      run_id: string
      type: string
      name: string
      confidence: number
    }, ExtArgs["result"]["detection"]>
    composites: {}
  }

  type DetectionGetPayload<S extends boolean | null | undefined | DetectionDefaultArgs> = $Result.GetResult<Prisma.$DetectionPayload, S>

  type DetectionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<DetectionFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: DetectionCountAggregateInputType | true
    }

  export interface DetectionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Detection'], meta: { name: 'Detection' } }
    /**
     * Find zero or one Detection that matches the filter.
     * @param {DetectionFindUniqueArgs} args - Arguments to find a Detection
     * @example
     * // Get one Detection
     * const detection = await prisma.detection.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DetectionFindUniqueArgs>(args: SelectSubset<T, DetectionFindUniqueArgs<ExtArgs>>): Prisma__DetectionClient<$Result.GetResult<Prisma.$DetectionPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Detection that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {DetectionFindUniqueOrThrowArgs} args - Arguments to find a Detection
     * @example
     * // Get one Detection
     * const detection = await prisma.detection.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DetectionFindUniqueOrThrowArgs>(args: SelectSubset<T, DetectionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DetectionClient<$Result.GetResult<Prisma.$DetectionPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Detection that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DetectionFindFirstArgs} args - Arguments to find a Detection
     * @example
     * // Get one Detection
     * const detection = await prisma.detection.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DetectionFindFirstArgs>(args?: SelectSubset<T, DetectionFindFirstArgs<ExtArgs>>): Prisma__DetectionClient<$Result.GetResult<Prisma.$DetectionPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Detection that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DetectionFindFirstOrThrowArgs} args - Arguments to find a Detection
     * @example
     * // Get one Detection
     * const detection = await prisma.detection.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DetectionFindFirstOrThrowArgs>(args?: SelectSubset<T, DetectionFindFirstOrThrowArgs<ExtArgs>>): Prisma__DetectionClient<$Result.GetResult<Prisma.$DetectionPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Detections that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DetectionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Detections
     * const detections = await prisma.detection.findMany()
     * 
     * // Get first 10 Detections
     * const detections = await prisma.detection.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const detectionWithIdOnly = await prisma.detection.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DetectionFindManyArgs>(args?: SelectSubset<T, DetectionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DetectionPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Detection.
     * @param {DetectionCreateArgs} args - Arguments to create a Detection.
     * @example
     * // Create one Detection
     * const Detection = await prisma.detection.create({
     *   data: {
     *     // ... data to create a Detection
     *   }
     * })
     * 
     */
    create<T extends DetectionCreateArgs>(args: SelectSubset<T, DetectionCreateArgs<ExtArgs>>): Prisma__DetectionClient<$Result.GetResult<Prisma.$DetectionPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Detections.
     * @param {DetectionCreateManyArgs} args - Arguments to create many Detections.
     * @example
     * // Create many Detections
     * const detection = await prisma.detection.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DetectionCreateManyArgs>(args?: SelectSubset<T, DetectionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Detections and returns the data saved in the database.
     * @param {DetectionCreateManyAndReturnArgs} args - Arguments to create many Detections.
     * @example
     * // Create many Detections
     * const detection = await prisma.detection.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Detections and only return the `id`
     * const detectionWithIdOnly = await prisma.detection.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DetectionCreateManyAndReturnArgs>(args?: SelectSubset<T, DetectionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DetectionPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Detection.
     * @param {DetectionDeleteArgs} args - Arguments to delete one Detection.
     * @example
     * // Delete one Detection
     * const Detection = await prisma.detection.delete({
     *   where: {
     *     // ... filter to delete one Detection
     *   }
     * })
     * 
     */
    delete<T extends DetectionDeleteArgs>(args: SelectSubset<T, DetectionDeleteArgs<ExtArgs>>): Prisma__DetectionClient<$Result.GetResult<Prisma.$DetectionPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Detection.
     * @param {DetectionUpdateArgs} args - Arguments to update one Detection.
     * @example
     * // Update one Detection
     * const detection = await prisma.detection.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DetectionUpdateArgs>(args: SelectSubset<T, DetectionUpdateArgs<ExtArgs>>): Prisma__DetectionClient<$Result.GetResult<Prisma.$DetectionPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Detections.
     * @param {DetectionDeleteManyArgs} args - Arguments to filter Detections to delete.
     * @example
     * // Delete a few Detections
     * const { count } = await prisma.detection.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DetectionDeleteManyArgs>(args?: SelectSubset<T, DetectionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Detections.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DetectionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Detections
     * const detection = await prisma.detection.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DetectionUpdateManyArgs>(args: SelectSubset<T, DetectionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Detection.
     * @param {DetectionUpsertArgs} args - Arguments to update or create a Detection.
     * @example
     * // Update or create a Detection
     * const detection = await prisma.detection.upsert({
     *   create: {
     *     // ... data to create a Detection
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Detection we want to update
     *   }
     * })
     */
    upsert<T extends DetectionUpsertArgs>(args: SelectSubset<T, DetectionUpsertArgs<ExtArgs>>): Prisma__DetectionClient<$Result.GetResult<Prisma.$DetectionPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Detections.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DetectionCountArgs} args - Arguments to filter Detections to count.
     * @example
     * // Count the number of Detections
     * const count = await prisma.detection.count({
     *   where: {
     *     // ... the filter for the Detections we want to count
     *   }
     * })
    **/
    count<T extends DetectionCountArgs>(
      args?: Subset<T, DetectionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DetectionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Detection.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DetectionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DetectionAggregateArgs>(args: Subset<T, DetectionAggregateArgs>): Prisma.PrismaPromise<GetDetectionAggregateType<T>>

    /**
     * Group by Detection.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DetectionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends DetectionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DetectionGroupByArgs['orderBy'] }
        : { orderBy?: DetectionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, DetectionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDetectionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Detection model
   */
  readonly fields: DetectionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Detection.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DetectionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Detection model
   */ 
  interface DetectionFieldRefs {
    readonly id: FieldRef<"Detection", 'String'>
    readonly run_id: FieldRef<"Detection", 'String'>
    readonly type: FieldRef<"Detection", 'String'>
    readonly name: FieldRef<"Detection", 'String'>
    readonly confidence: FieldRef<"Detection", 'Float'>
  }
    

  // Custom InputTypes
  /**
   * Detection findUnique
   */
  export type DetectionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Detection
     */
    select?: DetectionSelect<ExtArgs> | null
    /**
     * Filter, which Detection to fetch.
     */
    where: DetectionWhereUniqueInput
  }

  /**
   * Detection findUniqueOrThrow
   */
  export type DetectionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Detection
     */
    select?: DetectionSelect<ExtArgs> | null
    /**
     * Filter, which Detection to fetch.
     */
    where: DetectionWhereUniqueInput
  }

  /**
   * Detection findFirst
   */
  export type DetectionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Detection
     */
    select?: DetectionSelect<ExtArgs> | null
    /**
     * Filter, which Detection to fetch.
     */
    where?: DetectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Detections to fetch.
     */
    orderBy?: DetectionOrderByWithRelationInput | DetectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Detections.
     */
    cursor?: DetectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Detections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Detections.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Detections.
     */
    distinct?: DetectionScalarFieldEnum | DetectionScalarFieldEnum[]
  }

  /**
   * Detection findFirstOrThrow
   */
  export type DetectionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Detection
     */
    select?: DetectionSelect<ExtArgs> | null
    /**
     * Filter, which Detection to fetch.
     */
    where?: DetectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Detections to fetch.
     */
    orderBy?: DetectionOrderByWithRelationInput | DetectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Detections.
     */
    cursor?: DetectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Detections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Detections.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Detections.
     */
    distinct?: DetectionScalarFieldEnum | DetectionScalarFieldEnum[]
  }

  /**
   * Detection findMany
   */
  export type DetectionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Detection
     */
    select?: DetectionSelect<ExtArgs> | null
    /**
     * Filter, which Detections to fetch.
     */
    where?: DetectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Detections to fetch.
     */
    orderBy?: DetectionOrderByWithRelationInput | DetectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Detections.
     */
    cursor?: DetectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Detections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Detections.
     */
    skip?: number
    distinct?: DetectionScalarFieldEnum | DetectionScalarFieldEnum[]
  }

  /**
   * Detection create
   */
  export type DetectionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Detection
     */
    select?: DetectionSelect<ExtArgs> | null
    /**
     * The data needed to create a Detection.
     */
    data: XOR<DetectionCreateInput, DetectionUncheckedCreateInput>
  }

  /**
   * Detection createMany
   */
  export type DetectionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Detections.
     */
    data: DetectionCreateManyInput | DetectionCreateManyInput[]
  }

  /**
   * Detection createManyAndReturn
   */
  export type DetectionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Detection
     */
    select?: DetectionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Detections.
     */
    data: DetectionCreateManyInput | DetectionCreateManyInput[]
  }

  /**
   * Detection update
   */
  export type DetectionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Detection
     */
    select?: DetectionSelect<ExtArgs> | null
    /**
     * The data needed to update a Detection.
     */
    data: XOR<DetectionUpdateInput, DetectionUncheckedUpdateInput>
    /**
     * Choose, which Detection to update.
     */
    where: DetectionWhereUniqueInput
  }

  /**
   * Detection updateMany
   */
  export type DetectionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Detections.
     */
    data: XOR<DetectionUpdateManyMutationInput, DetectionUncheckedUpdateManyInput>
    /**
     * Filter which Detections to update
     */
    where?: DetectionWhereInput
  }

  /**
   * Detection upsert
   */
  export type DetectionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Detection
     */
    select?: DetectionSelect<ExtArgs> | null
    /**
     * The filter to search for the Detection to update in case it exists.
     */
    where: DetectionWhereUniqueInput
    /**
     * In case the Detection found by the `where` argument doesn't exist, create a new Detection with this data.
     */
    create: XOR<DetectionCreateInput, DetectionUncheckedCreateInput>
    /**
     * In case the Detection was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DetectionUpdateInput, DetectionUncheckedUpdateInput>
  }

  /**
   * Detection delete
   */
  export type DetectionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Detection
     */
    select?: DetectionSelect<ExtArgs> | null
    /**
     * Filter which Detection to delete.
     */
    where: DetectionWhereUniqueInput
  }

  /**
   * Detection deleteMany
   */
  export type DetectionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Detections to delete
     */
    where?: DetectionWhereInput
  }

  /**
   * Detection without action
   */
  export type DetectionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Detection
     */
    select?: DetectionSelect<ExtArgs> | null
  }


  /**
   * Model RepoInstruction
   */

  export type AggregateRepoInstruction = {
    _count: RepoInstructionCountAggregateOutputType | null
    _min: RepoInstructionMinAggregateOutputType | null
    _max: RepoInstructionMaxAggregateOutputType | null
  }

  export type RepoInstructionMinAggregateOutputType = {
    id: string | null
    project_id: string | null
    content: string | null
    source_file: string | null
    category: string | null
    title: string | null
    created_at: Date | null
  }

  export type RepoInstructionMaxAggregateOutputType = {
    id: string | null
    project_id: string | null
    content: string | null
    source_file: string | null
    category: string | null
    title: string | null
    created_at: Date | null
  }

  export type RepoInstructionCountAggregateOutputType = {
    id: number
    project_id: number
    content: number
    source_file: number
    category: number
    title: number
    created_at: number
    _all: number
  }


  export type RepoInstructionMinAggregateInputType = {
    id?: true
    project_id?: true
    content?: true
    source_file?: true
    category?: true
    title?: true
    created_at?: true
  }

  export type RepoInstructionMaxAggregateInputType = {
    id?: true
    project_id?: true
    content?: true
    source_file?: true
    category?: true
    title?: true
    created_at?: true
  }

  export type RepoInstructionCountAggregateInputType = {
    id?: true
    project_id?: true
    content?: true
    source_file?: true
    category?: true
    title?: true
    created_at?: true
    _all?: true
  }

  export type RepoInstructionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RepoInstruction to aggregate.
     */
    where?: RepoInstructionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RepoInstructions to fetch.
     */
    orderBy?: RepoInstructionOrderByWithRelationInput | RepoInstructionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RepoInstructionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RepoInstructions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RepoInstructions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned RepoInstructions
    **/
    _count?: true | RepoInstructionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RepoInstructionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RepoInstructionMaxAggregateInputType
  }

  export type GetRepoInstructionAggregateType<T extends RepoInstructionAggregateArgs> = {
        [P in keyof T & keyof AggregateRepoInstruction]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRepoInstruction[P]>
      : GetScalarType<T[P], AggregateRepoInstruction[P]>
  }




  export type RepoInstructionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RepoInstructionWhereInput
    orderBy?: RepoInstructionOrderByWithAggregationInput | RepoInstructionOrderByWithAggregationInput[]
    by: RepoInstructionScalarFieldEnum[] | RepoInstructionScalarFieldEnum
    having?: RepoInstructionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RepoInstructionCountAggregateInputType | true
    _min?: RepoInstructionMinAggregateInputType
    _max?: RepoInstructionMaxAggregateInputType
  }

  export type RepoInstructionGroupByOutputType = {
    id: string
    project_id: string
    content: string
    source_file: string
    category: string
    title: string
    created_at: Date
    _count: RepoInstructionCountAggregateOutputType | null
    _min: RepoInstructionMinAggregateOutputType | null
    _max: RepoInstructionMaxAggregateOutputType | null
  }

  type GetRepoInstructionGroupByPayload<T extends RepoInstructionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RepoInstructionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RepoInstructionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RepoInstructionGroupByOutputType[P]>
            : GetScalarType<T[P], RepoInstructionGroupByOutputType[P]>
        }
      >
    >


  export type RepoInstructionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    project_id?: boolean
    content?: boolean
    source_file?: boolean
    category?: boolean
    title?: boolean
    created_at?: boolean
  }, ExtArgs["result"]["repoInstruction"]>

  export type RepoInstructionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    project_id?: boolean
    content?: boolean
    source_file?: boolean
    category?: boolean
    title?: boolean
    created_at?: boolean
  }, ExtArgs["result"]["repoInstruction"]>

  export type RepoInstructionSelectScalar = {
    id?: boolean
    project_id?: boolean
    content?: boolean
    source_file?: boolean
    category?: boolean
    title?: boolean
    created_at?: boolean
  }


  export type $RepoInstructionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "RepoInstruction"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      project_id: string
      content: string
      source_file: string
      category: string
      title: string
      created_at: Date
    }, ExtArgs["result"]["repoInstruction"]>
    composites: {}
  }

  type RepoInstructionGetPayload<S extends boolean | null | undefined | RepoInstructionDefaultArgs> = $Result.GetResult<Prisma.$RepoInstructionPayload, S>

  type RepoInstructionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<RepoInstructionFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: RepoInstructionCountAggregateInputType | true
    }

  export interface RepoInstructionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['RepoInstruction'], meta: { name: 'RepoInstruction' } }
    /**
     * Find zero or one RepoInstruction that matches the filter.
     * @param {RepoInstructionFindUniqueArgs} args - Arguments to find a RepoInstruction
     * @example
     * // Get one RepoInstruction
     * const repoInstruction = await prisma.repoInstruction.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RepoInstructionFindUniqueArgs>(args: SelectSubset<T, RepoInstructionFindUniqueArgs<ExtArgs>>): Prisma__RepoInstructionClient<$Result.GetResult<Prisma.$RepoInstructionPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one RepoInstruction that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {RepoInstructionFindUniqueOrThrowArgs} args - Arguments to find a RepoInstruction
     * @example
     * // Get one RepoInstruction
     * const repoInstruction = await prisma.repoInstruction.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RepoInstructionFindUniqueOrThrowArgs>(args: SelectSubset<T, RepoInstructionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RepoInstructionClient<$Result.GetResult<Prisma.$RepoInstructionPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first RepoInstruction that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RepoInstructionFindFirstArgs} args - Arguments to find a RepoInstruction
     * @example
     * // Get one RepoInstruction
     * const repoInstruction = await prisma.repoInstruction.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RepoInstructionFindFirstArgs>(args?: SelectSubset<T, RepoInstructionFindFirstArgs<ExtArgs>>): Prisma__RepoInstructionClient<$Result.GetResult<Prisma.$RepoInstructionPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first RepoInstruction that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RepoInstructionFindFirstOrThrowArgs} args - Arguments to find a RepoInstruction
     * @example
     * // Get one RepoInstruction
     * const repoInstruction = await prisma.repoInstruction.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RepoInstructionFindFirstOrThrowArgs>(args?: SelectSubset<T, RepoInstructionFindFirstOrThrowArgs<ExtArgs>>): Prisma__RepoInstructionClient<$Result.GetResult<Prisma.$RepoInstructionPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more RepoInstructions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RepoInstructionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RepoInstructions
     * const repoInstructions = await prisma.repoInstruction.findMany()
     * 
     * // Get first 10 RepoInstructions
     * const repoInstructions = await prisma.repoInstruction.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const repoInstructionWithIdOnly = await prisma.repoInstruction.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RepoInstructionFindManyArgs>(args?: SelectSubset<T, RepoInstructionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RepoInstructionPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a RepoInstruction.
     * @param {RepoInstructionCreateArgs} args - Arguments to create a RepoInstruction.
     * @example
     * // Create one RepoInstruction
     * const RepoInstruction = await prisma.repoInstruction.create({
     *   data: {
     *     // ... data to create a RepoInstruction
     *   }
     * })
     * 
     */
    create<T extends RepoInstructionCreateArgs>(args: SelectSubset<T, RepoInstructionCreateArgs<ExtArgs>>): Prisma__RepoInstructionClient<$Result.GetResult<Prisma.$RepoInstructionPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many RepoInstructions.
     * @param {RepoInstructionCreateManyArgs} args - Arguments to create many RepoInstructions.
     * @example
     * // Create many RepoInstructions
     * const repoInstruction = await prisma.repoInstruction.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RepoInstructionCreateManyArgs>(args?: SelectSubset<T, RepoInstructionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many RepoInstructions and returns the data saved in the database.
     * @param {RepoInstructionCreateManyAndReturnArgs} args - Arguments to create many RepoInstructions.
     * @example
     * // Create many RepoInstructions
     * const repoInstruction = await prisma.repoInstruction.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many RepoInstructions and only return the `id`
     * const repoInstructionWithIdOnly = await prisma.repoInstruction.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RepoInstructionCreateManyAndReturnArgs>(args?: SelectSubset<T, RepoInstructionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RepoInstructionPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a RepoInstruction.
     * @param {RepoInstructionDeleteArgs} args - Arguments to delete one RepoInstruction.
     * @example
     * // Delete one RepoInstruction
     * const RepoInstruction = await prisma.repoInstruction.delete({
     *   where: {
     *     // ... filter to delete one RepoInstruction
     *   }
     * })
     * 
     */
    delete<T extends RepoInstructionDeleteArgs>(args: SelectSubset<T, RepoInstructionDeleteArgs<ExtArgs>>): Prisma__RepoInstructionClient<$Result.GetResult<Prisma.$RepoInstructionPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one RepoInstruction.
     * @param {RepoInstructionUpdateArgs} args - Arguments to update one RepoInstruction.
     * @example
     * // Update one RepoInstruction
     * const repoInstruction = await prisma.repoInstruction.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RepoInstructionUpdateArgs>(args: SelectSubset<T, RepoInstructionUpdateArgs<ExtArgs>>): Prisma__RepoInstructionClient<$Result.GetResult<Prisma.$RepoInstructionPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more RepoInstructions.
     * @param {RepoInstructionDeleteManyArgs} args - Arguments to filter RepoInstructions to delete.
     * @example
     * // Delete a few RepoInstructions
     * const { count } = await prisma.repoInstruction.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RepoInstructionDeleteManyArgs>(args?: SelectSubset<T, RepoInstructionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RepoInstructions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RepoInstructionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RepoInstructions
     * const repoInstruction = await prisma.repoInstruction.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RepoInstructionUpdateManyArgs>(args: SelectSubset<T, RepoInstructionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one RepoInstruction.
     * @param {RepoInstructionUpsertArgs} args - Arguments to update or create a RepoInstruction.
     * @example
     * // Update or create a RepoInstruction
     * const repoInstruction = await prisma.repoInstruction.upsert({
     *   create: {
     *     // ... data to create a RepoInstruction
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RepoInstruction we want to update
     *   }
     * })
     */
    upsert<T extends RepoInstructionUpsertArgs>(args: SelectSubset<T, RepoInstructionUpsertArgs<ExtArgs>>): Prisma__RepoInstructionClient<$Result.GetResult<Prisma.$RepoInstructionPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of RepoInstructions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RepoInstructionCountArgs} args - Arguments to filter RepoInstructions to count.
     * @example
     * // Count the number of RepoInstructions
     * const count = await prisma.repoInstruction.count({
     *   where: {
     *     // ... the filter for the RepoInstructions we want to count
     *   }
     * })
    **/
    count<T extends RepoInstructionCountArgs>(
      args?: Subset<T, RepoInstructionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RepoInstructionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a RepoInstruction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RepoInstructionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RepoInstructionAggregateArgs>(args: Subset<T, RepoInstructionAggregateArgs>): Prisma.PrismaPromise<GetRepoInstructionAggregateType<T>>

    /**
     * Group by RepoInstruction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RepoInstructionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RepoInstructionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RepoInstructionGroupByArgs['orderBy'] }
        : { orderBy?: RepoInstructionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RepoInstructionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRepoInstructionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the RepoInstruction model
   */
  readonly fields: RepoInstructionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for RepoInstruction.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RepoInstructionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the RepoInstruction model
   */ 
  interface RepoInstructionFieldRefs {
    readonly id: FieldRef<"RepoInstruction", 'String'>
    readonly project_id: FieldRef<"RepoInstruction", 'String'>
    readonly content: FieldRef<"RepoInstruction", 'String'>
    readonly source_file: FieldRef<"RepoInstruction", 'String'>
    readonly category: FieldRef<"RepoInstruction", 'String'>
    readonly title: FieldRef<"RepoInstruction", 'String'>
    readonly created_at: FieldRef<"RepoInstruction", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * RepoInstruction findUnique
   */
  export type RepoInstructionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RepoInstruction
     */
    select?: RepoInstructionSelect<ExtArgs> | null
    /**
     * Filter, which RepoInstruction to fetch.
     */
    where: RepoInstructionWhereUniqueInput
  }

  /**
   * RepoInstruction findUniqueOrThrow
   */
  export type RepoInstructionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RepoInstruction
     */
    select?: RepoInstructionSelect<ExtArgs> | null
    /**
     * Filter, which RepoInstruction to fetch.
     */
    where: RepoInstructionWhereUniqueInput
  }

  /**
   * RepoInstruction findFirst
   */
  export type RepoInstructionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RepoInstruction
     */
    select?: RepoInstructionSelect<ExtArgs> | null
    /**
     * Filter, which RepoInstruction to fetch.
     */
    where?: RepoInstructionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RepoInstructions to fetch.
     */
    orderBy?: RepoInstructionOrderByWithRelationInput | RepoInstructionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RepoInstructions.
     */
    cursor?: RepoInstructionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RepoInstructions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RepoInstructions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RepoInstructions.
     */
    distinct?: RepoInstructionScalarFieldEnum | RepoInstructionScalarFieldEnum[]
  }

  /**
   * RepoInstruction findFirstOrThrow
   */
  export type RepoInstructionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RepoInstruction
     */
    select?: RepoInstructionSelect<ExtArgs> | null
    /**
     * Filter, which RepoInstruction to fetch.
     */
    where?: RepoInstructionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RepoInstructions to fetch.
     */
    orderBy?: RepoInstructionOrderByWithRelationInput | RepoInstructionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RepoInstructions.
     */
    cursor?: RepoInstructionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RepoInstructions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RepoInstructions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RepoInstructions.
     */
    distinct?: RepoInstructionScalarFieldEnum | RepoInstructionScalarFieldEnum[]
  }

  /**
   * RepoInstruction findMany
   */
  export type RepoInstructionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RepoInstruction
     */
    select?: RepoInstructionSelect<ExtArgs> | null
    /**
     * Filter, which RepoInstructions to fetch.
     */
    where?: RepoInstructionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RepoInstructions to fetch.
     */
    orderBy?: RepoInstructionOrderByWithRelationInput | RepoInstructionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing RepoInstructions.
     */
    cursor?: RepoInstructionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RepoInstructions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RepoInstructions.
     */
    skip?: number
    distinct?: RepoInstructionScalarFieldEnum | RepoInstructionScalarFieldEnum[]
  }

  /**
   * RepoInstruction create
   */
  export type RepoInstructionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RepoInstruction
     */
    select?: RepoInstructionSelect<ExtArgs> | null
    /**
     * The data needed to create a RepoInstruction.
     */
    data: XOR<RepoInstructionCreateInput, RepoInstructionUncheckedCreateInput>
  }

  /**
   * RepoInstruction createMany
   */
  export type RepoInstructionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many RepoInstructions.
     */
    data: RepoInstructionCreateManyInput | RepoInstructionCreateManyInput[]
  }

  /**
   * RepoInstruction createManyAndReturn
   */
  export type RepoInstructionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RepoInstruction
     */
    select?: RepoInstructionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many RepoInstructions.
     */
    data: RepoInstructionCreateManyInput | RepoInstructionCreateManyInput[]
  }

  /**
   * RepoInstruction update
   */
  export type RepoInstructionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RepoInstruction
     */
    select?: RepoInstructionSelect<ExtArgs> | null
    /**
     * The data needed to update a RepoInstruction.
     */
    data: XOR<RepoInstructionUpdateInput, RepoInstructionUncheckedUpdateInput>
    /**
     * Choose, which RepoInstruction to update.
     */
    where: RepoInstructionWhereUniqueInput
  }

  /**
   * RepoInstruction updateMany
   */
  export type RepoInstructionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update RepoInstructions.
     */
    data: XOR<RepoInstructionUpdateManyMutationInput, RepoInstructionUncheckedUpdateManyInput>
    /**
     * Filter which RepoInstructions to update
     */
    where?: RepoInstructionWhereInput
  }

  /**
   * RepoInstruction upsert
   */
  export type RepoInstructionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RepoInstruction
     */
    select?: RepoInstructionSelect<ExtArgs> | null
    /**
     * The filter to search for the RepoInstruction to update in case it exists.
     */
    where: RepoInstructionWhereUniqueInput
    /**
     * In case the RepoInstruction found by the `where` argument doesn't exist, create a new RepoInstruction with this data.
     */
    create: XOR<RepoInstructionCreateInput, RepoInstructionUncheckedCreateInput>
    /**
     * In case the RepoInstruction was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RepoInstructionUpdateInput, RepoInstructionUncheckedUpdateInput>
  }

  /**
   * RepoInstruction delete
   */
  export type RepoInstructionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RepoInstruction
     */
    select?: RepoInstructionSelect<ExtArgs> | null
    /**
     * Filter which RepoInstruction to delete.
     */
    where: RepoInstructionWhereUniqueInput
  }

  /**
   * RepoInstruction deleteMany
   */
  export type RepoInstructionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RepoInstructions to delete
     */
    where?: RepoInstructionWhereInput
  }

  /**
   * RepoInstruction without action
   */
  export type RepoInstructionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RepoInstruction
     */
    select?: RepoInstructionSelect<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UserScalarFieldEnum: {
    id: 'id',
    name: 'name',
    email: 'email',
    createdAt: 'createdAt'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const ConfigScalarFieldEnum: {
    id: 'id',
    key: 'key',
    value: 'value',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ConfigScalarFieldEnum = (typeof ConfigScalarFieldEnum)[keyof typeof ConfigScalarFieldEnum]


  export const HealthTestDefinitionScalarFieldEnum: {
    id: 'id',
    name: 'name',
    target_url: 'target_url',
    method: 'method',
    expected_status: 'expected_status',
    frequency_cron: 'frequency_cron',
    critical_level: 'critical_level',
    is_active: 'is_active',
    created_at: 'created_at',
    updated_at: 'updated_at'
  };

  export type HealthTestDefinitionScalarFieldEnum = (typeof HealthTestDefinitionScalarFieldEnum)[keyof typeof HealthTestDefinitionScalarFieldEnum]


  export const HealthTestResultScalarFieldEnum: {
    id: 'id',
    test_def_id: 'test_def_id',
    timestamp: 'timestamp',
    status: 'status',
    latency_ms: 'latency_ms',
    error_message: 'error_message',
    ai_analysis: 'ai_analysis',
    logs: 'logs',
    run_id: 'run_id'
  };

  export type HealthTestResultScalarFieldEnum = (typeof HealthTestResultScalarFieldEnum)[keyof typeof HealthTestResultScalarFieldEnum]


  export const HealthIncidentScalarFieldEnum: {
    id: 'id',
    test_def_id: 'test_def_id',
    status: 'status',
    severity: 'severity',
    started_at: 'started_at',
    resolved_at: 'resolved_at',
    summary: 'summary'
  };

  export type HealthIncidentScalarFieldEnum = (typeof HealthIncidentScalarFieldEnum)[keyof typeof HealthIncidentScalarFieldEnum]


  export const HealthCheckRunScalarFieldEnum: {
    id: 'id',
    timestamp: 'timestamp',
    trigger_type: 'trigger_type',
    overall_status: 'overall_status',
    duration_ms: 'duration_ms',
    meta: 'meta'
  };

  export type HealthCheckRunScalarFieldEnum = (typeof HealthCheckRunScalarFieldEnum)[keyof typeof HealthCheckRunScalarFieldEnum]


  export const ThreadScalarFieldEnum: {
    id: 'id',
    title: 'title',
    agentId: 'agentId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ThreadScalarFieldEnum = (typeof ThreadScalarFieldEnum)[keyof typeof ThreadScalarFieldEnum]


  export const MessageScalarFieldEnum: {
    id: 'id',
    threadId: 'threadId',
    role: 'role',
    content: 'content',
    metadata: 'metadata',
    createdAt: 'createdAt'
  };

  export type MessageScalarFieldEnum = (typeof MessageScalarFieldEnum)[keyof typeof MessageScalarFieldEnum]


  export const AgentLogScalarFieldEnum: {
    id: 'id',
    agentName: 'agentName',
    level: 'level',
    action: 'action',
    content: 'content',
    traceId: 'traceId',
    createdAt: 'createdAt'
  };

  export type AgentLogScalarFieldEnum = (typeof AgentLogScalarFieldEnum)[keyof typeof AgentLogScalarFieldEnum]


  export const MemoryScalarFieldEnum: {
    id: 'id',
    agentId: 'agentId',
    key: 'key',
    value: 'value',
    embedding: 'embedding',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type MemoryScalarFieldEnum = (typeof MemoryScalarFieldEnum)[keyof typeof MemoryScalarFieldEnum]


  export const TemplateProjectScalarFieldEnum: {
    id: 'id',
    name: 'name',
    repo_url: 'repo_url',
    repo_full_name: 'repo_full_name',
    root_dir: 'root_dir',
    frontend_type: 'frontend_type',
    css_tooling: 'css_tooling',
    build_tool: 'build_tool',
    ai_summary: 'ai_summary',
    ai_tags_json: 'ai_tags_json',
    updated_at: 'updated_at'
  };

  export type TemplateProjectScalarFieldEnum = (typeof TemplateProjectScalarFieldEnum)[keyof typeof TemplateProjectScalarFieldEnum]


  export const AnalyzerRunScalarFieldEnum: {
    id: 'id',
    project_id: 'project_id',
    status: 'status',
    model_name: 'model_name',
    started_at: 'started_at',
    completed_at: 'completed_at'
  };

  export type AnalyzerRunScalarFieldEnum = (typeof AnalyzerRunScalarFieldEnum)[keyof typeof AnalyzerRunScalarFieldEnum]


  export const DetectionScalarFieldEnum: {
    id: 'id',
    run_id: 'run_id',
    type: 'type',
    name: 'name',
    confidence: 'confidence'
  };

  export type DetectionScalarFieldEnum = (typeof DetectionScalarFieldEnum)[keyof typeof DetectionScalarFieldEnum]


  export const RepoInstructionScalarFieldEnum: {
    id: 'id',
    project_id: 'project_id',
    content: 'content',
    source_file: 'source_file',
    category: 'category',
    title: 'title',
    created_at: 'created_at'
  };

  export type RepoInstructionScalarFieldEnum = (typeof RepoInstructionScalarFieldEnum)[keyof typeof RepoInstructionScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references 
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: StringFilter<"User"> | string
    name?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    createdAt?: DateTimeFilter<"User"> | Date | string
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    createdAt?: SortOrder
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    name?: StringFilter<"User"> | string
    createdAt?: DateTimeFilter<"User"> | Date | string
  }, "id" | "email">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    createdAt?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"User"> | string
    name?: StringWithAggregatesFilter<"User"> | string
    email?: StringWithAggregatesFilter<"User"> | string
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
  }

  export type ConfigWhereInput = {
    AND?: ConfigWhereInput | ConfigWhereInput[]
    OR?: ConfigWhereInput[]
    NOT?: ConfigWhereInput | ConfigWhereInput[]
    id?: StringFilter<"Config"> | string
    key?: StringFilter<"Config"> | string
    value?: StringFilter<"Config"> | string
    createdAt?: DateTimeFilter<"Config"> | Date | string
    updatedAt?: DateTimeFilter<"Config"> | Date | string
  }

  export type ConfigOrderByWithRelationInput = {
    id?: SortOrder
    key?: SortOrder
    value?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ConfigWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    key?: string
    AND?: ConfigWhereInput | ConfigWhereInput[]
    OR?: ConfigWhereInput[]
    NOT?: ConfigWhereInput | ConfigWhereInput[]
    value?: StringFilter<"Config"> | string
    createdAt?: DateTimeFilter<"Config"> | Date | string
    updatedAt?: DateTimeFilter<"Config"> | Date | string
  }, "id" | "key">

  export type ConfigOrderByWithAggregationInput = {
    id?: SortOrder
    key?: SortOrder
    value?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ConfigCountOrderByAggregateInput
    _max?: ConfigMaxOrderByAggregateInput
    _min?: ConfigMinOrderByAggregateInput
  }

  export type ConfigScalarWhereWithAggregatesInput = {
    AND?: ConfigScalarWhereWithAggregatesInput | ConfigScalarWhereWithAggregatesInput[]
    OR?: ConfigScalarWhereWithAggregatesInput[]
    NOT?: ConfigScalarWhereWithAggregatesInput | ConfigScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Config"> | string
    key?: StringWithAggregatesFilter<"Config"> | string
    value?: StringWithAggregatesFilter<"Config"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Config"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Config"> | Date | string
  }

  export type HealthTestDefinitionWhereInput = {
    AND?: HealthTestDefinitionWhereInput | HealthTestDefinitionWhereInput[]
    OR?: HealthTestDefinitionWhereInput[]
    NOT?: HealthTestDefinitionWhereInput | HealthTestDefinitionWhereInput[]
    id?: StringFilter<"HealthTestDefinition"> | string
    name?: StringFilter<"HealthTestDefinition"> | string
    target_url?: StringNullableFilter<"HealthTestDefinition"> | string | null
    method?: StringFilter<"HealthTestDefinition"> | string
    expected_status?: IntFilter<"HealthTestDefinition"> | number
    frequency_cron?: StringNullableFilter<"HealthTestDefinition"> | string | null
    critical_level?: StringFilter<"HealthTestDefinition"> | string
    is_active?: BoolFilter<"HealthTestDefinition"> | boolean
    created_at?: DateTimeFilter<"HealthTestDefinition"> | Date | string
    updated_at?: DateTimeFilter<"HealthTestDefinition"> | Date | string
    results?: HealthTestResultListRelationFilter
  }

  export type HealthTestDefinitionOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    target_url?: SortOrderInput | SortOrder
    method?: SortOrder
    expected_status?: SortOrder
    frequency_cron?: SortOrderInput | SortOrder
    critical_level?: SortOrder
    is_active?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    results?: HealthTestResultOrderByRelationAggregateInput
  }

  export type HealthTestDefinitionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: HealthTestDefinitionWhereInput | HealthTestDefinitionWhereInput[]
    OR?: HealthTestDefinitionWhereInput[]
    NOT?: HealthTestDefinitionWhereInput | HealthTestDefinitionWhereInput[]
    name?: StringFilter<"HealthTestDefinition"> | string
    target_url?: StringNullableFilter<"HealthTestDefinition"> | string | null
    method?: StringFilter<"HealthTestDefinition"> | string
    expected_status?: IntFilter<"HealthTestDefinition"> | number
    frequency_cron?: StringNullableFilter<"HealthTestDefinition"> | string | null
    critical_level?: StringFilter<"HealthTestDefinition"> | string
    is_active?: BoolFilter<"HealthTestDefinition"> | boolean
    created_at?: DateTimeFilter<"HealthTestDefinition"> | Date | string
    updated_at?: DateTimeFilter<"HealthTestDefinition"> | Date | string
    results?: HealthTestResultListRelationFilter
  }, "id">

  export type HealthTestDefinitionOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    target_url?: SortOrderInput | SortOrder
    method?: SortOrder
    expected_status?: SortOrder
    frequency_cron?: SortOrderInput | SortOrder
    critical_level?: SortOrder
    is_active?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    _count?: HealthTestDefinitionCountOrderByAggregateInput
    _avg?: HealthTestDefinitionAvgOrderByAggregateInput
    _max?: HealthTestDefinitionMaxOrderByAggregateInput
    _min?: HealthTestDefinitionMinOrderByAggregateInput
    _sum?: HealthTestDefinitionSumOrderByAggregateInput
  }

  export type HealthTestDefinitionScalarWhereWithAggregatesInput = {
    AND?: HealthTestDefinitionScalarWhereWithAggregatesInput | HealthTestDefinitionScalarWhereWithAggregatesInput[]
    OR?: HealthTestDefinitionScalarWhereWithAggregatesInput[]
    NOT?: HealthTestDefinitionScalarWhereWithAggregatesInput | HealthTestDefinitionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"HealthTestDefinition"> | string
    name?: StringWithAggregatesFilter<"HealthTestDefinition"> | string
    target_url?: StringNullableWithAggregatesFilter<"HealthTestDefinition"> | string | null
    method?: StringWithAggregatesFilter<"HealthTestDefinition"> | string
    expected_status?: IntWithAggregatesFilter<"HealthTestDefinition"> | number
    frequency_cron?: StringNullableWithAggregatesFilter<"HealthTestDefinition"> | string | null
    critical_level?: StringWithAggregatesFilter<"HealthTestDefinition"> | string
    is_active?: BoolWithAggregatesFilter<"HealthTestDefinition"> | boolean
    created_at?: DateTimeWithAggregatesFilter<"HealthTestDefinition"> | Date | string
    updated_at?: DateTimeWithAggregatesFilter<"HealthTestDefinition"> | Date | string
  }

  export type HealthTestResultWhereInput = {
    AND?: HealthTestResultWhereInput | HealthTestResultWhereInput[]
    OR?: HealthTestResultWhereInput[]
    NOT?: HealthTestResultWhereInput | HealthTestResultWhereInput[]
    id?: StringFilter<"HealthTestResult"> | string
    test_def_id?: StringNullableFilter<"HealthTestResult"> | string | null
    timestamp?: DateTimeFilter<"HealthTestResult"> | Date | string
    status?: StringFilter<"HealthTestResult"> | string
    latency_ms?: IntFilter<"HealthTestResult"> | number
    error_message?: StringNullableFilter<"HealthTestResult"> | string | null
    ai_analysis?: StringNullableFilter<"HealthTestResult"> | string | null
    logs?: StringNullableFilter<"HealthTestResult"> | string | null
    run_id?: StringNullableFilter<"HealthTestResult"> | string | null
    test_def?: XOR<HealthTestDefinitionNullableRelationFilter, HealthTestDefinitionWhereInput> | null
    run?: XOR<HealthCheckRunNullableRelationFilter, HealthCheckRunWhereInput> | null
  }

  export type HealthTestResultOrderByWithRelationInput = {
    id?: SortOrder
    test_def_id?: SortOrderInput | SortOrder
    timestamp?: SortOrder
    status?: SortOrder
    latency_ms?: SortOrder
    error_message?: SortOrderInput | SortOrder
    ai_analysis?: SortOrderInput | SortOrder
    logs?: SortOrderInput | SortOrder
    run_id?: SortOrderInput | SortOrder
    test_def?: HealthTestDefinitionOrderByWithRelationInput
    run?: HealthCheckRunOrderByWithRelationInput
  }

  export type HealthTestResultWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: HealthTestResultWhereInput | HealthTestResultWhereInput[]
    OR?: HealthTestResultWhereInput[]
    NOT?: HealthTestResultWhereInput | HealthTestResultWhereInput[]
    test_def_id?: StringNullableFilter<"HealthTestResult"> | string | null
    timestamp?: DateTimeFilter<"HealthTestResult"> | Date | string
    status?: StringFilter<"HealthTestResult"> | string
    latency_ms?: IntFilter<"HealthTestResult"> | number
    error_message?: StringNullableFilter<"HealthTestResult"> | string | null
    ai_analysis?: StringNullableFilter<"HealthTestResult"> | string | null
    logs?: StringNullableFilter<"HealthTestResult"> | string | null
    run_id?: StringNullableFilter<"HealthTestResult"> | string | null
    test_def?: XOR<HealthTestDefinitionNullableRelationFilter, HealthTestDefinitionWhereInput> | null
    run?: XOR<HealthCheckRunNullableRelationFilter, HealthCheckRunWhereInput> | null
  }, "id">

  export type HealthTestResultOrderByWithAggregationInput = {
    id?: SortOrder
    test_def_id?: SortOrderInput | SortOrder
    timestamp?: SortOrder
    status?: SortOrder
    latency_ms?: SortOrder
    error_message?: SortOrderInput | SortOrder
    ai_analysis?: SortOrderInput | SortOrder
    logs?: SortOrderInput | SortOrder
    run_id?: SortOrderInput | SortOrder
    _count?: HealthTestResultCountOrderByAggregateInput
    _avg?: HealthTestResultAvgOrderByAggregateInput
    _max?: HealthTestResultMaxOrderByAggregateInput
    _min?: HealthTestResultMinOrderByAggregateInput
    _sum?: HealthTestResultSumOrderByAggregateInput
  }

  export type HealthTestResultScalarWhereWithAggregatesInput = {
    AND?: HealthTestResultScalarWhereWithAggregatesInput | HealthTestResultScalarWhereWithAggregatesInput[]
    OR?: HealthTestResultScalarWhereWithAggregatesInput[]
    NOT?: HealthTestResultScalarWhereWithAggregatesInput | HealthTestResultScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"HealthTestResult"> | string
    test_def_id?: StringNullableWithAggregatesFilter<"HealthTestResult"> | string | null
    timestamp?: DateTimeWithAggregatesFilter<"HealthTestResult"> | Date | string
    status?: StringWithAggregatesFilter<"HealthTestResult"> | string
    latency_ms?: IntWithAggregatesFilter<"HealthTestResult"> | number
    error_message?: StringNullableWithAggregatesFilter<"HealthTestResult"> | string | null
    ai_analysis?: StringNullableWithAggregatesFilter<"HealthTestResult"> | string | null
    logs?: StringNullableWithAggregatesFilter<"HealthTestResult"> | string | null
    run_id?: StringNullableWithAggregatesFilter<"HealthTestResult"> | string | null
  }

  export type HealthIncidentWhereInput = {
    AND?: HealthIncidentWhereInput | HealthIncidentWhereInput[]
    OR?: HealthIncidentWhereInput[]
    NOT?: HealthIncidentWhereInput | HealthIncidentWhereInput[]
    id?: StringFilter<"HealthIncident"> | string
    test_def_id?: StringFilter<"HealthIncident"> | string
    status?: StringFilter<"HealthIncident"> | string
    severity?: StringFilter<"HealthIncident"> | string
    started_at?: DateTimeFilter<"HealthIncident"> | Date | string
    resolved_at?: DateTimeNullableFilter<"HealthIncident"> | Date | string | null
    summary?: StringNullableFilter<"HealthIncident"> | string | null
  }

  export type HealthIncidentOrderByWithRelationInput = {
    id?: SortOrder
    test_def_id?: SortOrder
    status?: SortOrder
    severity?: SortOrder
    started_at?: SortOrder
    resolved_at?: SortOrderInput | SortOrder
    summary?: SortOrderInput | SortOrder
  }

  export type HealthIncidentWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: HealthIncidentWhereInput | HealthIncidentWhereInput[]
    OR?: HealthIncidentWhereInput[]
    NOT?: HealthIncidentWhereInput | HealthIncidentWhereInput[]
    test_def_id?: StringFilter<"HealthIncident"> | string
    status?: StringFilter<"HealthIncident"> | string
    severity?: StringFilter<"HealthIncident"> | string
    started_at?: DateTimeFilter<"HealthIncident"> | Date | string
    resolved_at?: DateTimeNullableFilter<"HealthIncident"> | Date | string | null
    summary?: StringNullableFilter<"HealthIncident"> | string | null
  }, "id">

  export type HealthIncidentOrderByWithAggregationInput = {
    id?: SortOrder
    test_def_id?: SortOrder
    status?: SortOrder
    severity?: SortOrder
    started_at?: SortOrder
    resolved_at?: SortOrderInput | SortOrder
    summary?: SortOrderInput | SortOrder
    _count?: HealthIncidentCountOrderByAggregateInput
    _max?: HealthIncidentMaxOrderByAggregateInput
    _min?: HealthIncidentMinOrderByAggregateInput
  }

  export type HealthIncidentScalarWhereWithAggregatesInput = {
    AND?: HealthIncidentScalarWhereWithAggregatesInput | HealthIncidentScalarWhereWithAggregatesInput[]
    OR?: HealthIncidentScalarWhereWithAggregatesInput[]
    NOT?: HealthIncidentScalarWhereWithAggregatesInput | HealthIncidentScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"HealthIncident"> | string
    test_def_id?: StringWithAggregatesFilter<"HealthIncident"> | string
    status?: StringWithAggregatesFilter<"HealthIncident"> | string
    severity?: StringWithAggregatesFilter<"HealthIncident"> | string
    started_at?: DateTimeWithAggregatesFilter<"HealthIncident"> | Date | string
    resolved_at?: DateTimeNullableWithAggregatesFilter<"HealthIncident"> | Date | string | null
    summary?: StringNullableWithAggregatesFilter<"HealthIncident"> | string | null
  }

  export type HealthCheckRunWhereInput = {
    AND?: HealthCheckRunWhereInput | HealthCheckRunWhereInput[]
    OR?: HealthCheckRunWhereInput[]
    NOT?: HealthCheckRunWhereInput | HealthCheckRunWhereInput[]
    id?: StringFilter<"HealthCheckRun"> | string
    timestamp?: DateTimeFilter<"HealthCheckRun"> | Date | string
    trigger_type?: StringFilter<"HealthCheckRun"> | string
    overall_status?: StringFilter<"HealthCheckRun"> | string
    duration_ms?: IntFilter<"HealthCheckRun"> | number
    meta?: StringNullableFilter<"HealthCheckRun"> | string | null
    results?: HealthTestResultListRelationFilter
  }

  export type HealthCheckRunOrderByWithRelationInput = {
    id?: SortOrder
    timestamp?: SortOrder
    trigger_type?: SortOrder
    overall_status?: SortOrder
    duration_ms?: SortOrder
    meta?: SortOrderInput | SortOrder
    results?: HealthTestResultOrderByRelationAggregateInput
  }

  export type HealthCheckRunWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: HealthCheckRunWhereInput | HealthCheckRunWhereInput[]
    OR?: HealthCheckRunWhereInput[]
    NOT?: HealthCheckRunWhereInput | HealthCheckRunWhereInput[]
    timestamp?: DateTimeFilter<"HealthCheckRun"> | Date | string
    trigger_type?: StringFilter<"HealthCheckRun"> | string
    overall_status?: StringFilter<"HealthCheckRun"> | string
    duration_ms?: IntFilter<"HealthCheckRun"> | number
    meta?: StringNullableFilter<"HealthCheckRun"> | string | null
    results?: HealthTestResultListRelationFilter
  }, "id">

  export type HealthCheckRunOrderByWithAggregationInput = {
    id?: SortOrder
    timestamp?: SortOrder
    trigger_type?: SortOrder
    overall_status?: SortOrder
    duration_ms?: SortOrder
    meta?: SortOrderInput | SortOrder
    _count?: HealthCheckRunCountOrderByAggregateInput
    _avg?: HealthCheckRunAvgOrderByAggregateInput
    _max?: HealthCheckRunMaxOrderByAggregateInput
    _min?: HealthCheckRunMinOrderByAggregateInput
    _sum?: HealthCheckRunSumOrderByAggregateInput
  }

  export type HealthCheckRunScalarWhereWithAggregatesInput = {
    AND?: HealthCheckRunScalarWhereWithAggregatesInput | HealthCheckRunScalarWhereWithAggregatesInput[]
    OR?: HealthCheckRunScalarWhereWithAggregatesInput[]
    NOT?: HealthCheckRunScalarWhereWithAggregatesInput | HealthCheckRunScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"HealthCheckRun"> | string
    timestamp?: DateTimeWithAggregatesFilter<"HealthCheckRun"> | Date | string
    trigger_type?: StringWithAggregatesFilter<"HealthCheckRun"> | string
    overall_status?: StringWithAggregatesFilter<"HealthCheckRun"> | string
    duration_ms?: IntWithAggregatesFilter<"HealthCheckRun"> | number
    meta?: StringNullableWithAggregatesFilter<"HealthCheckRun"> | string | null
  }

  export type ThreadWhereInput = {
    AND?: ThreadWhereInput | ThreadWhereInput[]
    OR?: ThreadWhereInput[]
    NOT?: ThreadWhereInput | ThreadWhereInput[]
    id?: StringFilter<"Thread"> | string
    title?: StringNullableFilter<"Thread"> | string | null
    agentId?: StringFilter<"Thread"> | string
    createdAt?: DateTimeFilter<"Thread"> | Date | string
    updatedAt?: DateTimeFilter<"Thread"> | Date | string
    messages?: MessageListRelationFilter
  }

  export type ThreadOrderByWithRelationInput = {
    id?: SortOrder
    title?: SortOrderInput | SortOrder
    agentId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    messages?: MessageOrderByRelationAggregateInput
  }

  export type ThreadWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ThreadWhereInput | ThreadWhereInput[]
    OR?: ThreadWhereInput[]
    NOT?: ThreadWhereInput | ThreadWhereInput[]
    title?: StringNullableFilter<"Thread"> | string | null
    agentId?: StringFilter<"Thread"> | string
    createdAt?: DateTimeFilter<"Thread"> | Date | string
    updatedAt?: DateTimeFilter<"Thread"> | Date | string
    messages?: MessageListRelationFilter
  }, "id">

  export type ThreadOrderByWithAggregationInput = {
    id?: SortOrder
    title?: SortOrderInput | SortOrder
    agentId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ThreadCountOrderByAggregateInput
    _max?: ThreadMaxOrderByAggregateInput
    _min?: ThreadMinOrderByAggregateInput
  }

  export type ThreadScalarWhereWithAggregatesInput = {
    AND?: ThreadScalarWhereWithAggregatesInput | ThreadScalarWhereWithAggregatesInput[]
    OR?: ThreadScalarWhereWithAggregatesInput[]
    NOT?: ThreadScalarWhereWithAggregatesInput | ThreadScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Thread"> | string
    title?: StringNullableWithAggregatesFilter<"Thread"> | string | null
    agentId?: StringWithAggregatesFilter<"Thread"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Thread"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Thread"> | Date | string
  }

  export type MessageWhereInput = {
    AND?: MessageWhereInput | MessageWhereInput[]
    OR?: MessageWhereInput[]
    NOT?: MessageWhereInput | MessageWhereInput[]
    id?: StringFilter<"Message"> | string
    threadId?: StringFilter<"Message"> | string
    role?: StringFilter<"Message"> | string
    content?: StringFilter<"Message"> | string
    metadata?: StringNullableFilter<"Message"> | string | null
    createdAt?: DateTimeFilter<"Message"> | Date | string
    thread?: XOR<ThreadRelationFilter, ThreadWhereInput>
  }

  export type MessageOrderByWithRelationInput = {
    id?: SortOrder
    threadId?: SortOrder
    role?: SortOrder
    content?: SortOrder
    metadata?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    thread?: ThreadOrderByWithRelationInput
  }

  export type MessageWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: MessageWhereInput | MessageWhereInput[]
    OR?: MessageWhereInput[]
    NOT?: MessageWhereInput | MessageWhereInput[]
    threadId?: StringFilter<"Message"> | string
    role?: StringFilter<"Message"> | string
    content?: StringFilter<"Message"> | string
    metadata?: StringNullableFilter<"Message"> | string | null
    createdAt?: DateTimeFilter<"Message"> | Date | string
    thread?: XOR<ThreadRelationFilter, ThreadWhereInput>
  }, "id">

  export type MessageOrderByWithAggregationInput = {
    id?: SortOrder
    threadId?: SortOrder
    role?: SortOrder
    content?: SortOrder
    metadata?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: MessageCountOrderByAggregateInput
    _max?: MessageMaxOrderByAggregateInput
    _min?: MessageMinOrderByAggregateInput
  }

  export type MessageScalarWhereWithAggregatesInput = {
    AND?: MessageScalarWhereWithAggregatesInput | MessageScalarWhereWithAggregatesInput[]
    OR?: MessageScalarWhereWithAggregatesInput[]
    NOT?: MessageScalarWhereWithAggregatesInput | MessageScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Message"> | string
    threadId?: StringWithAggregatesFilter<"Message"> | string
    role?: StringWithAggregatesFilter<"Message"> | string
    content?: StringWithAggregatesFilter<"Message"> | string
    metadata?: StringNullableWithAggregatesFilter<"Message"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Message"> | Date | string
  }

  export type AgentLogWhereInput = {
    AND?: AgentLogWhereInput | AgentLogWhereInput[]
    OR?: AgentLogWhereInput[]
    NOT?: AgentLogWhereInput | AgentLogWhereInput[]
    id?: StringFilter<"AgentLog"> | string
    agentName?: StringFilter<"AgentLog"> | string
    level?: StringFilter<"AgentLog"> | string
    action?: StringFilter<"AgentLog"> | string
    content?: StringFilter<"AgentLog"> | string
    traceId?: StringNullableFilter<"AgentLog"> | string | null
    createdAt?: DateTimeFilter<"AgentLog"> | Date | string
  }

  export type AgentLogOrderByWithRelationInput = {
    id?: SortOrder
    agentName?: SortOrder
    level?: SortOrder
    action?: SortOrder
    content?: SortOrder
    traceId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
  }

  export type AgentLogWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: AgentLogWhereInput | AgentLogWhereInput[]
    OR?: AgentLogWhereInput[]
    NOT?: AgentLogWhereInput | AgentLogWhereInput[]
    agentName?: StringFilter<"AgentLog"> | string
    level?: StringFilter<"AgentLog"> | string
    action?: StringFilter<"AgentLog"> | string
    content?: StringFilter<"AgentLog"> | string
    traceId?: StringNullableFilter<"AgentLog"> | string | null
    createdAt?: DateTimeFilter<"AgentLog"> | Date | string
  }, "id">

  export type AgentLogOrderByWithAggregationInput = {
    id?: SortOrder
    agentName?: SortOrder
    level?: SortOrder
    action?: SortOrder
    content?: SortOrder
    traceId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: AgentLogCountOrderByAggregateInput
    _max?: AgentLogMaxOrderByAggregateInput
    _min?: AgentLogMinOrderByAggregateInput
  }

  export type AgentLogScalarWhereWithAggregatesInput = {
    AND?: AgentLogScalarWhereWithAggregatesInput | AgentLogScalarWhereWithAggregatesInput[]
    OR?: AgentLogScalarWhereWithAggregatesInput[]
    NOT?: AgentLogScalarWhereWithAggregatesInput | AgentLogScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"AgentLog"> | string
    agentName?: StringWithAggregatesFilter<"AgentLog"> | string
    level?: StringWithAggregatesFilter<"AgentLog"> | string
    action?: StringWithAggregatesFilter<"AgentLog"> | string
    content?: StringWithAggregatesFilter<"AgentLog"> | string
    traceId?: StringNullableWithAggregatesFilter<"AgentLog"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"AgentLog"> | Date | string
  }

  export type MemoryWhereInput = {
    AND?: MemoryWhereInput | MemoryWhereInput[]
    OR?: MemoryWhereInput[]
    NOT?: MemoryWhereInput | MemoryWhereInput[]
    id?: StringFilter<"Memory"> | string
    agentId?: StringFilter<"Memory"> | string
    key?: StringFilter<"Memory"> | string
    value?: StringFilter<"Memory"> | string
    embedding?: StringNullableFilter<"Memory"> | string | null
    createdAt?: DateTimeFilter<"Memory"> | Date | string
    updatedAt?: DateTimeFilter<"Memory"> | Date | string
  }

  export type MemoryOrderByWithRelationInput = {
    id?: SortOrder
    agentId?: SortOrder
    key?: SortOrder
    value?: SortOrder
    embedding?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MemoryWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    agentId_key?: MemoryAgentIdKeyCompoundUniqueInput
    AND?: MemoryWhereInput | MemoryWhereInput[]
    OR?: MemoryWhereInput[]
    NOT?: MemoryWhereInput | MemoryWhereInput[]
    agentId?: StringFilter<"Memory"> | string
    key?: StringFilter<"Memory"> | string
    value?: StringFilter<"Memory"> | string
    embedding?: StringNullableFilter<"Memory"> | string | null
    createdAt?: DateTimeFilter<"Memory"> | Date | string
    updatedAt?: DateTimeFilter<"Memory"> | Date | string
  }, "id" | "agentId_key">

  export type MemoryOrderByWithAggregationInput = {
    id?: SortOrder
    agentId?: SortOrder
    key?: SortOrder
    value?: SortOrder
    embedding?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: MemoryCountOrderByAggregateInput
    _max?: MemoryMaxOrderByAggregateInput
    _min?: MemoryMinOrderByAggregateInput
  }

  export type MemoryScalarWhereWithAggregatesInput = {
    AND?: MemoryScalarWhereWithAggregatesInput | MemoryScalarWhereWithAggregatesInput[]
    OR?: MemoryScalarWhereWithAggregatesInput[]
    NOT?: MemoryScalarWhereWithAggregatesInput | MemoryScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Memory"> | string
    agentId?: StringWithAggregatesFilter<"Memory"> | string
    key?: StringWithAggregatesFilter<"Memory"> | string
    value?: StringWithAggregatesFilter<"Memory"> | string
    embedding?: StringNullableWithAggregatesFilter<"Memory"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Memory"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Memory"> | Date | string
  }

  export type TemplateProjectWhereInput = {
    AND?: TemplateProjectWhereInput | TemplateProjectWhereInput[]
    OR?: TemplateProjectWhereInput[]
    NOT?: TemplateProjectWhereInput | TemplateProjectWhereInput[]
    id?: StringFilter<"TemplateProject"> | string
    name?: StringFilter<"TemplateProject"> | string
    repo_url?: StringFilter<"TemplateProject"> | string
    repo_full_name?: StringNullableFilter<"TemplateProject"> | string | null
    root_dir?: StringNullableFilter<"TemplateProject"> | string | null
    frontend_type?: StringNullableFilter<"TemplateProject"> | string | null
    css_tooling?: StringNullableFilter<"TemplateProject"> | string | null
    build_tool?: StringNullableFilter<"TemplateProject"> | string | null
    ai_summary?: StringNullableFilter<"TemplateProject"> | string | null
    ai_tags_json?: StringNullableFilter<"TemplateProject"> | string | null
    updated_at?: DateTimeFilter<"TemplateProject"> | Date | string
  }

  export type TemplateProjectOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    repo_url?: SortOrder
    repo_full_name?: SortOrderInput | SortOrder
    root_dir?: SortOrderInput | SortOrder
    frontend_type?: SortOrderInput | SortOrder
    css_tooling?: SortOrderInput | SortOrder
    build_tool?: SortOrderInput | SortOrder
    ai_summary?: SortOrderInput | SortOrder
    ai_tags_json?: SortOrderInput | SortOrder
    updated_at?: SortOrder
  }

  export type TemplateProjectWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: TemplateProjectWhereInput | TemplateProjectWhereInput[]
    OR?: TemplateProjectWhereInput[]
    NOT?: TemplateProjectWhereInput | TemplateProjectWhereInput[]
    name?: StringFilter<"TemplateProject"> | string
    repo_url?: StringFilter<"TemplateProject"> | string
    repo_full_name?: StringNullableFilter<"TemplateProject"> | string | null
    root_dir?: StringNullableFilter<"TemplateProject"> | string | null
    frontend_type?: StringNullableFilter<"TemplateProject"> | string | null
    css_tooling?: StringNullableFilter<"TemplateProject"> | string | null
    build_tool?: StringNullableFilter<"TemplateProject"> | string | null
    ai_summary?: StringNullableFilter<"TemplateProject"> | string | null
    ai_tags_json?: StringNullableFilter<"TemplateProject"> | string | null
    updated_at?: DateTimeFilter<"TemplateProject"> | Date | string
  }, "id">

  export type TemplateProjectOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    repo_url?: SortOrder
    repo_full_name?: SortOrderInput | SortOrder
    root_dir?: SortOrderInput | SortOrder
    frontend_type?: SortOrderInput | SortOrder
    css_tooling?: SortOrderInput | SortOrder
    build_tool?: SortOrderInput | SortOrder
    ai_summary?: SortOrderInput | SortOrder
    ai_tags_json?: SortOrderInput | SortOrder
    updated_at?: SortOrder
    _count?: TemplateProjectCountOrderByAggregateInput
    _max?: TemplateProjectMaxOrderByAggregateInput
    _min?: TemplateProjectMinOrderByAggregateInput
  }

  export type TemplateProjectScalarWhereWithAggregatesInput = {
    AND?: TemplateProjectScalarWhereWithAggregatesInput | TemplateProjectScalarWhereWithAggregatesInput[]
    OR?: TemplateProjectScalarWhereWithAggregatesInput[]
    NOT?: TemplateProjectScalarWhereWithAggregatesInput | TemplateProjectScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"TemplateProject"> | string
    name?: StringWithAggregatesFilter<"TemplateProject"> | string
    repo_url?: StringWithAggregatesFilter<"TemplateProject"> | string
    repo_full_name?: StringNullableWithAggregatesFilter<"TemplateProject"> | string | null
    root_dir?: StringNullableWithAggregatesFilter<"TemplateProject"> | string | null
    frontend_type?: StringNullableWithAggregatesFilter<"TemplateProject"> | string | null
    css_tooling?: StringNullableWithAggregatesFilter<"TemplateProject"> | string | null
    build_tool?: StringNullableWithAggregatesFilter<"TemplateProject"> | string | null
    ai_summary?: StringNullableWithAggregatesFilter<"TemplateProject"> | string | null
    ai_tags_json?: StringNullableWithAggregatesFilter<"TemplateProject"> | string | null
    updated_at?: DateTimeWithAggregatesFilter<"TemplateProject"> | Date | string
  }

  export type AnalyzerRunWhereInput = {
    AND?: AnalyzerRunWhereInput | AnalyzerRunWhereInput[]
    OR?: AnalyzerRunWhereInput[]
    NOT?: AnalyzerRunWhereInput | AnalyzerRunWhereInput[]
    id?: StringFilter<"AnalyzerRun"> | string
    project_id?: StringFilter<"AnalyzerRun"> | string
    status?: StringFilter<"AnalyzerRun"> | string
    model_name?: StringNullableFilter<"AnalyzerRun"> | string | null
    started_at?: DateTimeFilter<"AnalyzerRun"> | Date | string
    completed_at?: DateTimeNullableFilter<"AnalyzerRun"> | Date | string | null
  }

  export type AnalyzerRunOrderByWithRelationInput = {
    id?: SortOrder
    project_id?: SortOrder
    status?: SortOrder
    model_name?: SortOrderInput | SortOrder
    started_at?: SortOrder
    completed_at?: SortOrderInput | SortOrder
  }

  export type AnalyzerRunWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: AnalyzerRunWhereInput | AnalyzerRunWhereInput[]
    OR?: AnalyzerRunWhereInput[]
    NOT?: AnalyzerRunWhereInput | AnalyzerRunWhereInput[]
    project_id?: StringFilter<"AnalyzerRun"> | string
    status?: StringFilter<"AnalyzerRun"> | string
    model_name?: StringNullableFilter<"AnalyzerRun"> | string | null
    started_at?: DateTimeFilter<"AnalyzerRun"> | Date | string
    completed_at?: DateTimeNullableFilter<"AnalyzerRun"> | Date | string | null
  }, "id">

  export type AnalyzerRunOrderByWithAggregationInput = {
    id?: SortOrder
    project_id?: SortOrder
    status?: SortOrder
    model_name?: SortOrderInput | SortOrder
    started_at?: SortOrder
    completed_at?: SortOrderInput | SortOrder
    _count?: AnalyzerRunCountOrderByAggregateInput
    _max?: AnalyzerRunMaxOrderByAggregateInput
    _min?: AnalyzerRunMinOrderByAggregateInput
  }

  export type AnalyzerRunScalarWhereWithAggregatesInput = {
    AND?: AnalyzerRunScalarWhereWithAggregatesInput | AnalyzerRunScalarWhereWithAggregatesInput[]
    OR?: AnalyzerRunScalarWhereWithAggregatesInput[]
    NOT?: AnalyzerRunScalarWhereWithAggregatesInput | AnalyzerRunScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"AnalyzerRun"> | string
    project_id?: StringWithAggregatesFilter<"AnalyzerRun"> | string
    status?: StringWithAggregatesFilter<"AnalyzerRun"> | string
    model_name?: StringNullableWithAggregatesFilter<"AnalyzerRun"> | string | null
    started_at?: DateTimeWithAggregatesFilter<"AnalyzerRun"> | Date | string
    completed_at?: DateTimeNullableWithAggregatesFilter<"AnalyzerRun"> | Date | string | null
  }

  export type DetectionWhereInput = {
    AND?: DetectionWhereInput | DetectionWhereInput[]
    OR?: DetectionWhereInput[]
    NOT?: DetectionWhereInput | DetectionWhereInput[]
    id?: StringFilter<"Detection"> | string
    run_id?: StringFilter<"Detection"> | string
    type?: StringFilter<"Detection"> | string
    name?: StringFilter<"Detection"> | string
    confidence?: FloatFilter<"Detection"> | number
  }

  export type DetectionOrderByWithRelationInput = {
    id?: SortOrder
    run_id?: SortOrder
    type?: SortOrder
    name?: SortOrder
    confidence?: SortOrder
  }

  export type DetectionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: DetectionWhereInput | DetectionWhereInput[]
    OR?: DetectionWhereInput[]
    NOT?: DetectionWhereInput | DetectionWhereInput[]
    run_id?: StringFilter<"Detection"> | string
    type?: StringFilter<"Detection"> | string
    name?: StringFilter<"Detection"> | string
    confidence?: FloatFilter<"Detection"> | number
  }, "id">

  export type DetectionOrderByWithAggregationInput = {
    id?: SortOrder
    run_id?: SortOrder
    type?: SortOrder
    name?: SortOrder
    confidence?: SortOrder
    _count?: DetectionCountOrderByAggregateInput
    _avg?: DetectionAvgOrderByAggregateInput
    _max?: DetectionMaxOrderByAggregateInput
    _min?: DetectionMinOrderByAggregateInput
    _sum?: DetectionSumOrderByAggregateInput
  }

  export type DetectionScalarWhereWithAggregatesInput = {
    AND?: DetectionScalarWhereWithAggregatesInput | DetectionScalarWhereWithAggregatesInput[]
    OR?: DetectionScalarWhereWithAggregatesInput[]
    NOT?: DetectionScalarWhereWithAggregatesInput | DetectionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Detection"> | string
    run_id?: StringWithAggregatesFilter<"Detection"> | string
    type?: StringWithAggregatesFilter<"Detection"> | string
    name?: StringWithAggregatesFilter<"Detection"> | string
    confidence?: FloatWithAggregatesFilter<"Detection"> | number
  }

  export type RepoInstructionWhereInput = {
    AND?: RepoInstructionWhereInput | RepoInstructionWhereInput[]
    OR?: RepoInstructionWhereInput[]
    NOT?: RepoInstructionWhereInput | RepoInstructionWhereInput[]
    id?: StringFilter<"RepoInstruction"> | string
    project_id?: StringFilter<"RepoInstruction"> | string
    content?: StringFilter<"RepoInstruction"> | string
    source_file?: StringFilter<"RepoInstruction"> | string
    category?: StringFilter<"RepoInstruction"> | string
    title?: StringFilter<"RepoInstruction"> | string
    created_at?: DateTimeFilter<"RepoInstruction"> | Date | string
  }

  export type RepoInstructionOrderByWithRelationInput = {
    id?: SortOrder
    project_id?: SortOrder
    content?: SortOrder
    source_file?: SortOrder
    category?: SortOrder
    title?: SortOrder
    created_at?: SortOrder
  }

  export type RepoInstructionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: RepoInstructionWhereInput | RepoInstructionWhereInput[]
    OR?: RepoInstructionWhereInput[]
    NOT?: RepoInstructionWhereInput | RepoInstructionWhereInput[]
    project_id?: StringFilter<"RepoInstruction"> | string
    content?: StringFilter<"RepoInstruction"> | string
    source_file?: StringFilter<"RepoInstruction"> | string
    category?: StringFilter<"RepoInstruction"> | string
    title?: StringFilter<"RepoInstruction"> | string
    created_at?: DateTimeFilter<"RepoInstruction"> | Date | string
  }, "id">

  export type RepoInstructionOrderByWithAggregationInput = {
    id?: SortOrder
    project_id?: SortOrder
    content?: SortOrder
    source_file?: SortOrder
    category?: SortOrder
    title?: SortOrder
    created_at?: SortOrder
    _count?: RepoInstructionCountOrderByAggregateInput
    _max?: RepoInstructionMaxOrderByAggregateInput
    _min?: RepoInstructionMinOrderByAggregateInput
  }

  export type RepoInstructionScalarWhereWithAggregatesInput = {
    AND?: RepoInstructionScalarWhereWithAggregatesInput | RepoInstructionScalarWhereWithAggregatesInput[]
    OR?: RepoInstructionScalarWhereWithAggregatesInput[]
    NOT?: RepoInstructionScalarWhereWithAggregatesInput | RepoInstructionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"RepoInstruction"> | string
    project_id?: StringWithAggregatesFilter<"RepoInstruction"> | string
    content?: StringWithAggregatesFilter<"RepoInstruction"> | string
    source_file?: StringWithAggregatesFilter<"RepoInstruction"> | string
    category?: StringWithAggregatesFilter<"RepoInstruction"> | string
    title?: StringWithAggregatesFilter<"RepoInstruction"> | string
    created_at?: DateTimeWithAggregatesFilter<"RepoInstruction"> | Date | string
  }

  export type UserCreateInput = {
    id?: string
    name: string
    email: string
    createdAt?: Date | string
  }

  export type UserUncheckedCreateInput = {
    id?: string
    name: string
    email: string
    createdAt?: Date | string
  }

  export type UserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserCreateManyInput = {
    id?: string
    name: string
    email: string
    createdAt?: Date | string
  }

  export type UserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ConfigCreateInput = {
    id?: string
    key: string
    value: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ConfigUncheckedCreateInput = {
    id?: string
    key: string
    value: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ConfigUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    key?: StringFieldUpdateOperationsInput | string
    value?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ConfigUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    key?: StringFieldUpdateOperationsInput | string
    value?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ConfigCreateManyInput = {
    id?: string
    key: string
    value: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ConfigUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    key?: StringFieldUpdateOperationsInput | string
    value?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ConfigUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    key?: StringFieldUpdateOperationsInput | string
    value?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type HealthTestDefinitionCreateInput = {
    id?: string
    name: string
    target_url?: string | null
    method?: string
    expected_status?: number
    frequency_cron?: string | null
    critical_level?: string
    is_active?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    results?: HealthTestResultCreateNestedManyWithoutTest_defInput
  }

  export type HealthTestDefinitionUncheckedCreateInput = {
    id?: string
    name: string
    target_url?: string | null
    method?: string
    expected_status?: number
    frequency_cron?: string | null
    critical_level?: string
    is_active?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    results?: HealthTestResultUncheckedCreateNestedManyWithoutTest_defInput
  }

  export type HealthTestDefinitionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    target_url?: NullableStringFieldUpdateOperationsInput | string | null
    method?: StringFieldUpdateOperationsInput | string
    expected_status?: IntFieldUpdateOperationsInput | number
    frequency_cron?: NullableStringFieldUpdateOperationsInput | string | null
    critical_level?: StringFieldUpdateOperationsInput | string
    is_active?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    results?: HealthTestResultUpdateManyWithoutTest_defNestedInput
  }

  export type HealthTestDefinitionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    target_url?: NullableStringFieldUpdateOperationsInput | string | null
    method?: StringFieldUpdateOperationsInput | string
    expected_status?: IntFieldUpdateOperationsInput | number
    frequency_cron?: NullableStringFieldUpdateOperationsInput | string | null
    critical_level?: StringFieldUpdateOperationsInput | string
    is_active?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    results?: HealthTestResultUncheckedUpdateManyWithoutTest_defNestedInput
  }

  export type HealthTestDefinitionCreateManyInput = {
    id?: string
    name: string
    target_url?: string | null
    method?: string
    expected_status?: number
    frequency_cron?: string | null
    critical_level?: string
    is_active?: boolean
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type HealthTestDefinitionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    target_url?: NullableStringFieldUpdateOperationsInput | string | null
    method?: StringFieldUpdateOperationsInput | string
    expected_status?: IntFieldUpdateOperationsInput | number
    frequency_cron?: NullableStringFieldUpdateOperationsInput | string | null
    critical_level?: StringFieldUpdateOperationsInput | string
    is_active?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type HealthTestDefinitionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    target_url?: NullableStringFieldUpdateOperationsInput | string | null
    method?: StringFieldUpdateOperationsInput | string
    expected_status?: IntFieldUpdateOperationsInput | number
    frequency_cron?: NullableStringFieldUpdateOperationsInput | string | null
    critical_level?: StringFieldUpdateOperationsInput | string
    is_active?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type HealthTestResultCreateInput = {
    id?: string
    timestamp?: Date | string
    status: string
    latency_ms: number
    error_message?: string | null
    ai_analysis?: string | null
    logs?: string | null
    test_def?: HealthTestDefinitionCreateNestedOneWithoutResultsInput
    run?: HealthCheckRunCreateNestedOneWithoutResultsInput
  }

  export type HealthTestResultUncheckedCreateInput = {
    id?: string
    test_def_id?: string | null
    timestamp?: Date | string
    status: string
    latency_ms: number
    error_message?: string | null
    ai_analysis?: string | null
    logs?: string | null
    run_id?: string | null
  }

  export type HealthTestResultUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    latency_ms?: IntFieldUpdateOperationsInput | number
    error_message?: NullableStringFieldUpdateOperationsInput | string | null
    ai_analysis?: NullableStringFieldUpdateOperationsInput | string | null
    logs?: NullableStringFieldUpdateOperationsInput | string | null
    test_def?: HealthTestDefinitionUpdateOneWithoutResultsNestedInput
    run?: HealthCheckRunUpdateOneWithoutResultsNestedInput
  }

  export type HealthTestResultUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    test_def_id?: NullableStringFieldUpdateOperationsInput | string | null
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    latency_ms?: IntFieldUpdateOperationsInput | number
    error_message?: NullableStringFieldUpdateOperationsInput | string | null
    ai_analysis?: NullableStringFieldUpdateOperationsInput | string | null
    logs?: NullableStringFieldUpdateOperationsInput | string | null
    run_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type HealthTestResultCreateManyInput = {
    id?: string
    test_def_id?: string | null
    timestamp?: Date | string
    status: string
    latency_ms: number
    error_message?: string | null
    ai_analysis?: string | null
    logs?: string | null
    run_id?: string | null
  }

  export type HealthTestResultUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    latency_ms?: IntFieldUpdateOperationsInput | number
    error_message?: NullableStringFieldUpdateOperationsInput | string | null
    ai_analysis?: NullableStringFieldUpdateOperationsInput | string | null
    logs?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type HealthTestResultUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    test_def_id?: NullableStringFieldUpdateOperationsInput | string | null
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    latency_ms?: IntFieldUpdateOperationsInput | number
    error_message?: NullableStringFieldUpdateOperationsInput | string | null
    ai_analysis?: NullableStringFieldUpdateOperationsInput | string | null
    logs?: NullableStringFieldUpdateOperationsInput | string | null
    run_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type HealthIncidentCreateInput = {
    id?: string
    test_def_id: string
    status: string
    severity: string
    started_at?: Date | string
    resolved_at?: Date | string | null
    summary?: string | null
  }

  export type HealthIncidentUncheckedCreateInput = {
    id?: string
    test_def_id: string
    status: string
    severity: string
    started_at?: Date | string
    resolved_at?: Date | string | null
    summary?: string | null
  }

  export type HealthIncidentUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    test_def_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    severity?: StringFieldUpdateOperationsInput | string
    started_at?: DateTimeFieldUpdateOperationsInput | Date | string
    resolved_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    summary?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type HealthIncidentUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    test_def_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    severity?: StringFieldUpdateOperationsInput | string
    started_at?: DateTimeFieldUpdateOperationsInput | Date | string
    resolved_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    summary?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type HealthIncidentCreateManyInput = {
    id?: string
    test_def_id: string
    status: string
    severity: string
    started_at?: Date | string
    resolved_at?: Date | string | null
    summary?: string | null
  }

  export type HealthIncidentUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    test_def_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    severity?: StringFieldUpdateOperationsInput | string
    started_at?: DateTimeFieldUpdateOperationsInput | Date | string
    resolved_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    summary?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type HealthIncidentUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    test_def_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    severity?: StringFieldUpdateOperationsInput | string
    started_at?: DateTimeFieldUpdateOperationsInput | Date | string
    resolved_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    summary?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type HealthCheckRunCreateInput = {
    id: string
    timestamp: Date | string
    trigger_type: string
    overall_status: string
    duration_ms: number
    meta?: string | null
    results?: HealthTestResultCreateNestedManyWithoutRunInput
  }

  export type HealthCheckRunUncheckedCreateInput = {
    id: string
    timestamp: Date | string
    trigger_type: string
    overall_status: string
    duration_ms: number
    meta?: string | null
    results?: HealthTestResultUncheckedCreateNestedManyWithoutRunInput
  }

  export type HealthCheckRunUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    trigger_type?: StringFieldUpdateOperationsInput | string
    overall_status?: StringFieldUpdateOperationsInput | string
    duration_ms?: IntFieldUpdateOperationsInput | number
    meta?: NullableStringFieldUpdateOperationsInput | string | null
    results?: HealthTestResultUpdateManyWithoutRunNestedInput
  }

  export type HealthCheckRunUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    trigger_type?: StringFieldUpdateOperationsInput | string
    overall_status?: StringFieldUpdateOperationsInput | string
    duration_ms?: IntFieldUpdateOperationsInput | number
    meta?: NullableStringFieldUpdateOperationsInput | string | null
    results?: HealthTestResultUncheckedUpdateManyWithoutRunNestedInput
  }

  export type HealthCheckRunCreateManyInput = {
    id: string
    timestamp: Date | string
    trigger_type: string
    overall_status: string
    duration_ms: number
    meta?: string | null
  }

  export type HealthCheckRunUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    trigger_type?: StringFieldUpdateOperationsInput | string
    overall_status?: StringFieldUpdateOperationsInput | string
    duration_ms?: IntFieldUpdateOperationsInput | number
    meta?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type HealthCheckRunUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    trigger_type?: StringFieldUpdateOperationsInput | string
    overall_status?: StringFieldUpdateOperationsInput | string
    duration_ms?: IntFieldUpdateOperationsInput | number
    meta?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ThreadCreateInput = {
    id?: string
    title?: string | null
    agentId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    messages?: MessageCreateNestedManyWithoutThreadInput
  }

  export type ThreadUncheckedCreateInput = {
    id?: string
    title?: string | null
    agentId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    messages?: MessageUncheckedCreateNestedManyWithoutThreadInput
  }

  export type ThreadUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: NullableStringFieldUpdateOperationsInput | string | null
    agentId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    messages?: MessageUpdateManyWithoutThreadNestedInput
  }

  export type ThreadUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: NullableStringFieldUpdateOperationsInput | string | null
    agentId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    messages?: MessageUncheckedUpdateManyWithoutThreadNestedInput
  }

  export type ThreadCreateManyInput = {
    id?: string
    title?: string | null
    agentId: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ThreadUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: NullableStringFieldUpdateOperationsInput | string | null
    agentId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ThreadUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: NullableStringFieldUpdateOperationsInput | string | null
    agentId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MessageCreateInput = {
    id?: string
    role: string
    content: string
    metadata?: string | null
    createdAt?: Date | string
    thread: ThreadCreateNestedOneWithoutMessagesInput
  }

  export type MessageUncheckedCreateInput = {
    id?: string
    threadId: string
    role: string
    content: string
    metadata?: string | null
    createdAt?: Date | string
  }

  export type MessageUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    metadata?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    thread?: ThreadUpdateOneRequiredWithoutMessagesNestedInput
  }

  export type MessageUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    threadId?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    metadata?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MessageCreateManyInput = {
    id?: string
    threadId: string
    role: string
    content: string
    metadata?: string | null
    createdAt?: Date | string
  }

  export type MessageUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    metadata?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MessageUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    threadId?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    metadata?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AgentLogCreateInput = {
    id?: string
    agentName: string
    level: string
    action: string
    content: string
    traceId?: string | null
    createdAt?: Date | string
  }

  export type AgentLogUncheckedCreateInput = {
    id?: string
    agentName: string
    level: string
    action: string
    content: string
    traceId?: string | null
    createdAt?: Date | string
  }

  export type AgentLogUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    agentName?: StringFieldUpdateOperationsInput | string
    level?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    traceId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AgentLogUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    agentName?: StringFieldUpdateOperationsInput | string
    level?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    traceId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AgentLogCreateManyInput = {
    id?: string
    agentName: string
    level: string
    action: string
    content: string
    traceId?: string | null
    createdAt?: Date | string
  }

  export type AgentLogUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    agentName?: StringFieldUpdateOperationsInput | string
    level?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    traceId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AgentLogUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    agentName?: StringFieldUpdateOperationsInput | string
    level?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    traceId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MemoryCreateInput = {
    id?: string
    agentId: string
    key: string
    value: string
    embedding?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MemoryUncheckedCreateInput = {
    id?: string
    agentId: string
    key: string
    value: string
    embedding?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MemoryUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    agentId?: StringFieldUpdateOperationsInput | string
    key?: StringFieldUpdateOperationsInput | string
    value?: StringFieldUpdateOperationsInput | string
    embedding?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MemoryUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    agentId?: StringFieldUpdateOperationsInput | string
    key?: StringFieldUpdateOperationsInput | string
    value?: StringFieldUpdateOperationsInput | string
    embedding?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MemoryCreateManyInput = {
    id?: string
    agentId: string
    key: string
    value: string
    embedding?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MemoryUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    agentId?: StringFieldUpdateOperationsInput | string
    key?: StringFieldUpdateOperationsInput | string
    value?: StringFieldUpdateOperationsInput | string
    embedding?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MemoryUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    agentId?: StringFieldUpdateOperationsInput | string
    key?: StringFieldUpdateOperationsInput | string
    value?: StringFieldUpdateOperationsInput | string
    embedding?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TemplateProjectCreateInput = {
    id?: string
    name: string
    repo_url: string
    repo_full_name?: string | null
    root_dir?: string | null
    frontend_type?: string | null
    css_tooling?: string | null
    build_tool?: string | null
    ai_summary?: string | null
    ai_tags_json?: string | null
    updated_at?: Date | string
  }

  export type TemplateProjectUncheckedCreateInput = {
    id?: string
    name: string
    repo_url: string
    repo_full_name?: string | null
    root_dir?: string | null
    frontend_type?: string | null
    css_tooling?: string | null
    build_tool?: string | null
    ai_summary?: string | null
    ai_tags_json?: string | null
    updated_at?: Date | string
  }

  export type TemplateProjectUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    repo_url?: StringFieldUpdateOperationsInput | string
    repo_full_name?: NullableStringFieldUpdateOperationsInput | string | null
    root_dir?: NullableStringFieldUpdateOperationsInput | string | null
    frontend_type?: NullableStringFieldUpdateOperationsInput | string | null
    css_tooling?: NullableStringFieldUpdateOperationsInput | string | null
    build_tool?: NullableStringFieldUpdateOperationsInput | string | null
    ai_summary?: NullableStringFieldUpdateOperationsInput | string | null
    ai_tags_json?: NullableStringFieldUpdateOperationsInput | string | null
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TemplateProjectUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    repo_url?: StringFieldUpdateOperationsInput | string
    repo_full_name?: NullableStringFieldUpdateOperationsInput | string | null
    root_dir?: NullableStringFieldUpdateOperationsInput | string | null
    frontend_type?: NullableStringFieldUpdateOperationsInput | string | null
    css_tooling?: NullableStringFieldUpdateOperationsInput | string | null
    build_tool?: NullableStringFieldUpdateOperationsInput | string | null
    ai_summary?: NullableStringFieldUpdateOperationsInput | string | null
    ai_tags_json?: NullableStringFieldUpdateOperationsInput | string | null
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TemplateProjectCreateManyInput = {
    id?: string
    name: string
    repo_url: string
    repo_full_name?: string | null
    root_dir?: string | null
    frontend_type?: string | null
    css_tooling?: string | null
    build_tool?: string | null
    ai_summary?: string | null
    ai_tags_json?: string | null
    updated_at?: Date | string
  }

  export type TemplateProjectUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    repo_url?: StringFieldUpdateOperationsInput | string
    repo_full_name?: NullableStringFieldUpdateOperationsInput | string | null
    root_dir?: NullableStringFieldUpdateOperationsInput | string | null
    frontend_type?: NullableStringFieldUpdateOperationsInput | string | null
    css_tooling?: NullableStringFieldUpdateOperationsInput | string | null
    build_tool?: NullableStringFieldUpdateOperationsInput | string | null
    ai_summary?: NullableStringFieldUpdateOperationsInput | string | null
    ai_tags_json?: NullableStringFieldUpdateOperationsInput | string | null
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TemplateProjectUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    repo_url?: StringFieldUpdateOperationsInput | string
    repo_full_name?: NullableStringFieldUpdateOperationsInput | string | null
    root_dir?: NullableStringFieldUpdateOperationsInput | string | null
    frontend_type?: NullableStringFieldUpdateOperationsInput | string | null
    css_tooling?: NullableStringFieldUpdateOperationsInput | string | null
    build_tool?: NullableStringFieldUpdateOperationsInput | string | null
    ai_summary?: NullableStringFieldUpdateOperationsInput | string | null
    ai_tags_json?: NullableStringFieldUpdateOperationsInput | string | null
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnalyzerRunCreateInput = {
    id?: string
    project_id: string
    status: string
    model_name?: string | null
    started_at: Date | string
    completed_at?: Date | string | null
  }

  export type AnalyzerRunUncheckedCreateInput = {
    id?: string
    project_id: string
    status: string
    model_name?: string | null
    started_at: Date | string
    completed_at?: Date | string | null
  }

  export type AnalyzerRunUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    project_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    model_name?: NullableStringFieldUpdateOperationsInput | string | null
    started_at?: DateTimeFieldUpdateOperationsInput | Date | string
    completed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type AnalyzerRunUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    project_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    model_name?: NullableStringFieldUpdateOperationsInput | string | null
    started_at?: DateTimeFieldUpdateOperationsInput | Date | string
    completed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type AnalyzerRunCreateManyInput = {
    id?: string
    project_id: string
    status: string
    model_name?: string | null
    started_at: Date | string
    completed_at?: Date | string | null
  }

  export type AnalyzerRunUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    project_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    model_name?: NullableStringFieldUpdateOperationsInput | string | null
    started_at?: DateTimeFieldUpdateOperationsInput | Date | string
    completed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type AnalyzerRunUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    project_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    model_name?: NullableStringFieldUpdateOperationsInput | string | null
    started_at?: DateTimeFieldUpdateOperationsInput | Date | string
    completed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type DetectionCreateInput = {
    id?: string
    run_id: string
    type: string
    name: string
    confidence: number
  }

  export type DetectionUncheckedCreateInput = {
    id?: string
    run_id: string
    type: string
    name: string
    confidence: number
  }

  export type DetectionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    run_id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    confidence?: FloatFieldUpdateOperationsInput | number
  }

  export type DetectionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    run_id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    confidence?: FloatFieldUpdateOperationsInput | number
  }

  export type DetectionCreateManyInput = {
    id?: string
    run_id: string
    type: string
    name: string
    confidence: number
  }

  export type DetectionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    run_id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    confidence?: FloatFieldUpdateOperationsInput | number
  }

  export type DetectionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    run_id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    confidence?: FloatFieldUpdateOperationsInput | number
  }

  export type RepoInstructionCreateInput = {
    id?: string
    project_id: string
    content: string
    source_file: string
    category: string
    title: string
    created_at?: Date | string
  }

  export type RepoInstructionUncheckedCreateInput = {
    id?: string
    project_id: string
    content: string
    source_file: string
    category: string
    title: string
    created_at?: Date | string
  }

  export type RepoInstructionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    project_id?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    source_file?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RepoInstructionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    project_id?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    source_file?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RepoInstructionCreateManyInput = {
    id?: string
    project_id: string
    content: string
    source_file: string
    category: string
    title: string
    created_at?: Date | string
  }

  export type RepoInstructionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    project_id?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    source_file?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RepoInstructionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    project_id?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    source_file?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    createdAt?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    createdAt?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    createdAt?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type ConfigCountOrderByAggregateInput = {
    id?: SortOrder
    key?: SortOrder
    value?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ConfigMaxOrderByAggregateInput = {
    id?: SortOrder
    key?: SortOrder
    value?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ConfigMinOrderByAggregateInput = {
    id?: SortOrder
    key?: SortOrder
    value?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type HealthTestResultListRelationFilter = {
    every?: HealthTestResultWhereInput
    some?: HealthTestResultWhereInput
    none?: HealthTestResultWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type HealthTestResultOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type HealthTestDefinitionCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    target_url?: SortOrder
    method?: SortOrder
    expected_status?: SortOrder
    frequency_cron?: SortOrder
    critical_level?: SortOrder
    is_active?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type HealthTestDefinitionAvgOrderByAggregateInput = {
    expected_status?: SortOrder
  }

  export type HealthTestDefinitionMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    target_url?: SortOrder
    method?: SortOrder
    expected_status?: SortOrder
    frequency_cron?: SortOrder
    critical_level?: SortOrder
    is_active?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type HealthTestDefinitionMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    target_url?: SortOrder
    method?: SortOrder
    expected_status?: SortOrder
    frequency_cron?: SortOrder
    critical_level?: SortOrder
    is_active?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type HealthTestDefinitionSumOrderByAggregateInput = {
    expected_status?: SortOrder
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type HealthTestDefinitionNullableRelationFilter = {
    is?: HealthTestDefinitionWhereInput | null
    isNot?: HealthTestDefinitionWhereInput | null
  }

  export type HealthCheckRunNullableRelationFilter = {
    is?: HealthCheckRunWhereInput | null
    isNot?: HealthCheckRunWhereInput | null
  }

  export type HealthTestResultCountOrderByAggregateInput = {
    id?: SortOrder
    test_def_id?: SortOrder
    timestamp?: SortOrder
    status?: SortOrder
    latency_ms?: SortOrder
    error_message?: SortOrder
    ai_analysis?: SortOrder
    logs?: SortOrder
    run_id?: SortOrder
  }

  export type HealthTestResultAvgOrderByAggregateInput = {
    latency_ms?: SortOrder
  }

  export type HealthTestResultMaxOrderByAggregateInput = {
    id?: SortOrder
    test_def_id?: SortOrder
    timestamp?: SortOrder
    status?: SortOrder
    latency_ms?: SortOrder
    error_message?: SortOrder
    ai_analysis?: SortOrder
    logs?: SortOrder
    run_id?: SortOrder
  }

  export type HealthTestResultMinOrderByAggregateInput = {
    id?: SortOrder
    test_def_id?: SortOrder
    timestamp?: SortOrder
    status?: SortOrder
    latency_ms?: SortOrder
    error_message?: SortOrder
    ai_analysis?: SortOrder
    logs?: SortOrder
    run_id?: SortOrder
  }

  export type HealthTestResultSumOrderByAggregateInput = {
    latency_ms?: SortOrder
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type HealthIncidentCountOrderByAggregateInput = {
    id?: SortOrder
    test_def_id?: SortOrder
    status?: SortOrder
    severity?: SortOrder
    started_at?: SortOrder
    resolved_at?: SortOrder
    summary?: SortOrder
  }

  export type HealthIncidentMaxOrderByAggregateInput = {
    id?: SortOrder
    test_def_id?: SortOrder
    status?: SortOrder
    severity?: SortOrder
    started_at?: SortOrder
    resolved_at?: SortOrder
    summary?: SortOrder
  }

  export type HealthIncidentMinOrderByAggregateInput = {
    id?: SortOrder
    test_def_id?: SortOrder
    status?: SortOrder
    severity?: SortOrder
    started_at?: SortOrder
    resolved_at?: SortOrder
    summary?: SortOrder
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type HealthCheckRunCountOrderByAggregateInput = {
    id?: SortOrder
    timestamp?: SortOrder
    trigger_type?: SortOrder
    overall_status?: SortOrder
    duration_ms?: SortOrder
    meta?: SortOrder
  }

  export type HealthCheckRunAvgOrderByAggregateInput = {
    duration_ms?: SortOrder
  }

  export type HealthCheckRunMaxOrderByAggregateInput = {
    id?: SortOrder
    timestamp?: SortOrder
    trigger_type?: SortOrder
    overall_status?: SortOrder
    duration_ms?: SortOrder
    meta?: SortOrder
  }

  export type HealthCheckRunMinOrderByAggregateInput = {
    id?: SortOrder
    timestamp?: SortOrder
    trigger_type?: SortOrder
    overall_status?: SortOrder
    duration_ms?: SortOrder
    meta?: SortOrder
  }

  export type HealthCheckRunSumOrderByAggregateInput = {
    duration_ms?: SortOrder
  }

  export type MessageListRelationFilter = {
    every?: MessageWhereInput
    some?: MessageWhereInput
    none?: MessageWhereInput
  }

  export type MessageOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ThreadCountOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    agentId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ThreadMaxOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    agentId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ThreadMinOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    agentId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ThreadRelationFilter = {
    is?: ThreadWhereInput
    isNot?: ThreadWhereInput
  }

  export type MessageCountOrderByAggregateInput = {
    id?: SortOrder
    threadId?: SortOrder
    role?: SortOrder
    content?: SortOrder
    metadata?: SortOrder
    createdAt?: SortOrder
  }

  export type MessageMaxOrderByAggregateInput = {
    id?: SortOrder
    threadId?: SortOrder
    role?: SortOrder
    content?: SortOrder
    metadata?: SortOrder
    createdAt?: SortOrder
  }

  export type MessageMinOrderByAggregateInput = {
    id?: SortOrder
    threadId?: SortOrder
    role?: SortOrder
    content?: SortOrder
    metadata?: SortOrder
    createdAt?: SortOrder
  }

  export type AgentLogCountOrderByAggregateInput = {
    id?: SortOrder
    agentName?: SortOrder
    level?: SortOrder
    action?: SortOrder
    content?: SortOrder
    traceId?: SortOrder
    createdAt?: SortOrder
  }

  export type AgentLogMaxOrderByAggregateInput = {
    id?: SortOrder
    agentName?: SortOrder
    level?: SortOrder
    action?: SortOrder
    content?: SortOrder
    traceId?: SortOrder
    createdAt?: SortOrder
  }

  export type AgentLogMinOrderByAggregateInput = {
    id?: SortOrder
    agentName?: SortOrder
    level?: SortOrder
    action?: SortOrder
    content?: SortOrder
    traceId?: SortOrder
    createdAt?: SortOrder
  }

  export type MemoryAgentIdKeyCompoundUniqueInput = {
    agentId: string
    key: string
  }

  export type MemoryCountOrderByAggregateInput = {
    id?: SortOrder
    agentId?: SortOrder
    key?: SortOrder
    value?: SortOrder
    embedding?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MemoryMaxOrderByAggregateInput = {
    id?: SortOrder
    agentId?: SortOrder
    key?: SortOrder
    value?: SortOrder
    embedding?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MemoryMinOrderByAggregateInput = {
    id?: SortOrder
    agentId?: SortOrder
    key?: SortOrder
    value?: SortOrder
    embedding?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TemplateProjectCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    repo_url?: SortOrder
    repo_full_name?: SortOrder
    root_dir?: SortOrder
    frontend_type?: SortOrder
    css_tooling?: SortOrder
    build_tool?: SortOrder
    ai_summary?: SortOrder
    ai_tags_json?: SortOrder
    updated_at?: SortOrder
  }

  export type TemplateProjectMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    repo_url?: SortOrder
    repo_full_name?: SortOrder
    root_dir?: SortOrder
    frontend_type?: SortOrder
    css_tooling?: SortOrder
    build_tool?: SortOrder
    ai_summary?: SortOrder
    ai_tags_json?: SortOrder
    updated_at?: SortOrder
  }

  export type TemplateProjectMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    repo_url?: SortOrder
    repo_full_name?: SortOrder
    root_dir?: SortOrder
    frontend_type?: SortOrder
    css_tooling?: SortOrder
    build_tool?: SortOrder
    ai_summary?: SortOrder
    ai_tags_json?: SortOrder
    updated_at?: SortOrder
  }

  export type AnalyzerRunCountOrderByAggregateInput = {
    id?: SortOrder
    project_id?: SortOrder
    status?: SortOrder
    model_name?: SortOrder
    started_at?: SortOrder
    completed_at?: SortOrder
  }

  export type AnalyzerRunMaxOrderByAggregateInput = {
    id?: SortOrder
    project_id?: SortOrder
    status?: SortOrder
    model_name?: SortOrder
    started_at?: SortOrder
    completed_at?: SortOrder
  }

  export type AnalyzerRunMinOrderByAggregateInput = {
    id?: SortOrder
    project_id?: SortOrder
    status?: SortOrder
    model_name?: SortOrder
    started_at?: SortOrder
    completed_at?: SortOrder
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type DetectionCountOrderByAggregateInput = {
    id?: SortOrder
    run_id?: SortOrder
    type?: SortOrder
    name?: SortOrder
    confidence?: SortOrder
  }

  export type DetectionAvgOrderByAggregateInput = {
    confidence?: SortOrder
  }

  export type DetectionMaxOrderByAggregateInput = {
    id?: SortOrder
    run_id?: SortOrder
    type?: SortOrder
    name?: SortOrder
    confidence?: SortOrder
  }

  export type DetectionMinOrderByAggregateInput = {
    id?: SortOrder
    run_id?: SortOrder
    type?: SortOrder
    name?: SortOrder
    confidence?: SortOrder
  }

  export type DetectionSumOrderByAggregateInput = {
    confidence?: SortOrder
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type RepoInstructionCountOrderByAggregateInput = {
    id?: SortOrder
    project_id?: SortOrder
    content?: SortOrder
    source_file?: SortOrder
    category?: SortOrder
    title?: SortOrder
    created_at?: SortOrder
  }

  export type RepoInstructionMaxOrderByAggregateInput = {
    id?: SortOrder
    project_id?: SortOrder
    content?: SortOrder
    source_file?: SortOrder
    category?: SortOrder
    title?: SortOrder
    created_at?: SortOrder
  }

  export type RepoInstructionMinOrderByAggregateInput = {
    id?: SortOrder
    project_id?: SortOrder
    content?: SortOrder
    source_file?: SortOrder
    category?: SortOrder
    title?: SortOrder
    created_at?: SortOrder
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type HealthTestResultCreateNestedManyWithoutTest_defInput = {
    create?: XOR<HealthTestResultCreateWithoutTest_defInput, HealthTestResultUncheckedCreateWithoutTest_defInput> | HealthTestResultCreateWithoutTest_defInput[] | HealthTestResultUncheckedCreateWithoutTest_defInput[]
    connectOrCreate?: HealthTestResultCreateOrConnectWithoutTest_defInput | HealthTestResultCreateOrConnectWithoutTest_defInput[]
    createMany?: HealthTestResultCreateManyTest_defInputEnvelope
    connect?: HealthTestResultWhereUniqueInput | HealthTestResultWhereUniqueInput[]
  }

  export type HealthTestResultUncheckedCreateNestedManyWithoutTest_defInput = {
    create?: XOR<HealthTestResultCreateWithoutTest_defInput, HealthTestResultUncheckedCreateWithoutTest_defInput> | HealthTestResultCreateWithoutTest_defInput[] | HealthTestResultUncheckedCreateWithoutTest_defInput[]
    connectOrCreate?: HealthTestResultCreateOrConnectWithoutTest_defInput | HealthTestResultCreateOrConnectWithoutTest_defInput[]
    createMany?: HealthTestResultCreateManyTest_defInputEnvelope
    connect?: HealthTestResultWhereUniqueInput | HealthTestResultWhereUniqueInput[]
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type HealthTestResultUpdateManyWithoutTest_defNestedInput = {
    create?: XOR<HealthTestResultCreateWithoutTest_defInput, HealthTestResultUncheckedCreateWithoutTest_defInput> | HealthTestResultCreateWithoutTest_defInput[] | HealthTestResultUncheckedCreateWithoutTest_defInput[]
    connectOrCreate?: HealthTestResultCreateOrConnectWithoutTest_defInput | HealthTestResultCreateOrConnectWithoutTest_defInput[]
    upsert?: HealthTestResultUpsertWithWhereUniqueWithoutTest_defInput | HealthTestResultUpsertWithWhereUniqueWithoutTest_defInput[]
    createMany?: HealthTestResultCreateManyTest_defInputEnvelope
    set?: HealthTestResultWhereUniqueInput | HealthTestResultWhereUniqueInput[]
    disconnect?: HealthTestResultWhereUniqueInput | HealthTestResultWhereUniqueInput[]
    delete?: HealthTestResultWhereUniqueInput | HealthTestResultWhereUniqueInput[]
    connect?: HealthTestResultWhereUniqueInput | HealthTestResultWhereUniqueInput[]
    update?: HealthTestResultUpdateWithWhereUniqueWithoutTest_defInput | HealthTestResultUpdateWithWhereUniqueWithoutTest_defInput[]
    updateMany?: HealthTestResultUpdateManyWithWhereWithoutTest_defInput | HealthTestResultUpdateManyWithWhereWithoutTest_defInput[]
    deleteMany?: HealthTestResultScalarWhereInput | HealthTestResultScalarWhereInput[]
  }

  export type HealthTestResultUncheckedUpdateManyWithoutTest_defNestedInput = {
    create?: XOR<HealthTestResultCreateWithoutTest_defInput, HealthTestResultUncheckedCreateWithoutTest_defInput> | HealthTestResultCreateWithoutTest_defInput[] | HealthTestResultUncheckedCreateWithoutTest_defInput[]
    connectOrCreate?: HealthTestResultCreateOrConnectWithoutTest_defInput | HealthTestResultCreateOrConnectWithoutTest_defInput[]
    upsert?: HealthTestResultUpsertWithWhereUniqueWithoutTest_defInput | HealthTestResultUpsertWithWhereUniqueWithoutTest_defInput[]
    createMany?: HealthTestResultCreateManyTest_defInputEnvelope
    set?: HealthTestResultWhereUniqueInput | HealthTestResultWhereUniqueInput[]
    disconnect?: HealthTestResultWhereUniqueInput | HealthTestResultWhereUniqueInput[]
    delete?: HealthTestResultWhereUniqueInput | HealthTestResultWhereUniqueInput[]
    connect?: HealthTestResultWhereUniqueInput | HealthTestResultWhereUniqueInput[]
    update?: HealthTestResultUpdateWithWhereUniqueWithoutTest_defInput | HealthTestResultUpdateWithWhereUniqueWithoutTest_defInput[]
    updateMany?: HealthTestResultUpdateManyWithWhereWithoutTest_defInput | HealthTestResultUpdateManyWithWhereWithoutTest_defInput[]
    deleteMany?: HealthTestResultScalarWhereInput | HealthTestResultScalarWhereInput[]
  }

  export type HealthTestDefinitionCreateNestedOneWithoutResultsInput = {
    create?: XOR<HealthTestDefinitionCreateWithoutResultsInput, HealthTestDefinitionUncheckedCreateWithoutResultsInput>
    connectOrCreate?: HealthTestDefinitionCreateOrConnectWithoutResultsInput
    connect?: HealthTestDefinitionWhereUniqueInput
  }

  export type HealthCheckRunCreateNestedOneWithoutResultsInput = {
    create?: XOR<HealthCheckRunCreateWithoutResultsInput, HealthCheckRunUncheckedCreateWithoutResultsInput>
    connectOrCreate?: HealthCheckRunCreateOrConnectWithoutResultsInput
    connect?: HealthCheckRunWhereUniqueInput
  }

  export type HealthTestDefinitionUpdateOneWithoutResultsNestedInput = {
    create?: XOR<HealthTestDefinitionCreateWithoutResultsInput, HealthTestDefinitionUncheckedCreateWithoutResultsInput>
    connectOrCreate?: HealthTestDefinitionCreateOrConnectWithoutResultsInput
    upsert?: HealthTestDefinitionUpsertWithoutResultsInput
    disconnect?: HealthTestDefinitionWhereInput | boolean
    delete?: HealthTestDefinitionWhereInput | boolean
    connect?: HealthTestDefinitionWhereUniqueInput
    update?: XOR<XOR<HealthTestDefinitionUpdateToOneWithWhereWithoutResultsInput, HealthTestDefinitionUpdateWithoutResultsInput>, HealthTestDefinitionUncheckedUpdateWithoutResultsInput>
  }

  export type HealthCheckRunUpdateOneWithoutResultsNestedInput = {
    create?: XOR<HealthCheckRunCreateWithoutResultsInput, HealthCheckRunUncheckedCreateWithoutResultsInput>
    connectOrCreate?: HealthCheckRunCreateOrConnectWithoutResultsInput
    upsert?: HealthCheckRunUpsertWithoutResultsInput
    disconnect?: HealthCheckRunWhereInput | boolean
    delete?: HealthCheckRunWhereInput | boolean
    connect?: HealthCheckRunWhereUniqueInput
    update?: XOR<XOR<HealthCheckRunUpdateToOneWithWhereWithoutResultsInput, HealthCheckRunUpdateWithoutResultsInput>, HealthCheckRunUncheckedUpdateWithoutResultsInput>
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type HealthTestResultCreateNestedManyWithoutRunInput = {
    create?: XOR<HealthTestResultCreateWithoutRunInput, HealthTestResultUncheckedCreateWithoutRunInput> | HealthTestResultCreateWithoutRunInput[] | HealthTestResultUncheckedCreateWithoutRunInput[]
    connectOrCreate?: HealthTestResultCreateOrConnectWithoutRunInput | HealthTestResultCreateOrConnectWithoutRunInput[]
    createMany?: HealthTestResultCreateManyRunInputEnvelope
    connect?: HealthTestResultWhereUniqueInput | HealthTestResultWhereUniqueInput[]
  }

  export type HealthTestResultUncheckedCreateNestedManyWithoutRunInput = {
    create?: XOR<HealthTestResultCreateWithoutRunInput, HealthTestResultUncheckedCreateWithoutRunInput> | HealthTestResultCreateWithoutRunInput[] | HealthTestResultUncheckedCreateWithoutRunInput[]
    connectOrCreate?: HealthTestResultCreateOrConnectWithoutRunInput | HealthTestResultCreateOrConnectWithoutRunInput[]
    createMany?: HealthTestResultCreateManyRunInputEnvelope
    connect?: HealthTestResultWhereUniqueInput | HealthTestResultWhereUniqueInput[]
  }

  export type HealthTestResultUpdateManyWithoutRunNestedInput = {
    create?: XOR<HealthTestResultCreateWithoutRunInput, HealthTestResultUncheckedCreateWithoutRunInput> | HealthTestResultCreateWithoutRunInput[] | HealthTestResultUncheckedCreateWithoutRunInput[]
    connectOrCreate?: HealthTestResultCreateOrConnectWithoutRunInput | HealthTestResultCreateOrConnectWithoutRunInput[]
    upsert?: HealthTestResultUpsertWithWhereUniqueWithoutRunInput | HealthTestResultUpsertWithWhereUniqueWithoutRunInput[]
    createMany?: HealthTestResultCreateManyRunInputEnvelope
    set?: HealthTestResultWhereUniqueInput | HealthTestResultWhereUniqueInput[]
    disconnect?: HealthTestResultWhereUniqueInput | HealthTestResultWhereUniqueInput[]
    delete?: HealthTestResultWhereUniqueInput | HealthTestResultWhereUniqueInput[]
    connect?: HealthTestResultWhereUniqueInput | HealthTestResultWhereUniqueInput[]
    update?: HealthTestResultUpdateWithWhereUniqueWithoutRunInput | HealthTestResultUpdateWithWhereUniqueWithoutRunInput[]
    updateMany?: HealthTestResultUpdateManyWithWhereWithoutRunInput | HealthTestResultUpdateManyWithWhereWithoutRunInput[]
    deleteMany?: HealthTestResultScalarWhereInput | HealthTestResultScalarWhereInput[]
  }

  export type HealthTestResultUncheckedUpdateManyWithoutRunNestedInput = {
    create?: XOR<HealthTestResultCreateWithoutRunInput, HealthTestResultUncheckedCreateWithoutRunInput> | HealthTestResultCreateWithoutRunInput[] | HealthTestResultUncheckedCreateWithoutRunInput[]
    connectOrCreate?: HealthTestResultCreateOrConnectWithoutRunInput | HealthTestResultCreateOrConnectWithoutRunInput[]
    upsert?: HealthTestResultUpsertWithWhereUniqueWithoutRunInput | HealthTestResultUpsertWithWhereUniqueWithoutRunInput[]
    createMany?: HealthTestResultCreateManyRunInputEnvelope
    set?: HealthTestResultWhereUniqueInput | HealthTestResultWhereUniqueInput[]
    disconnect?: HealthTestResultWhereUniqueInput | HealthTestResultWhereUniqueInput[]
    delete?: HealthTestResultWhereUniqueInput | HealthTestResultWhereUniqueInput[]
    connect?: HealthTestResultWhereUniqueInput | HealthTestResultWhereUniqueInput[]
    update?: HealthTestResultUpdateWithWhereUniqueWithoutRunInput | HealthTestResultUpdateWithWhereUniqueWithoutRunInput[]
    updateMany?: HealthTestResultUpdateManyWithWhereWithoutRunInput | HealthTestResultUpdateManyWithWhereWithoutRunInput[]
    deleteMany?: HealthTestResultScalarWhereInput | HealthTestResultScalarWhereInput[]
  }

  export type MessageCreateNestedManyWithoutThreadInput = {
    create?: XOR<MessageCreateWithoutThreadInput, MessageUncheckedCreateWithoutThreadInput> | MessageCreateWithoutThreadInput[] | MessageUncheckedCreateWithoutThreadInput[]
    connectOrCreate?: MessageCreateOrConnectWithoutThreadInput | MessageCreateOrConnectWithoutThreadInput[]
    createMany?: MessageCreateManyThreadInputEnvelope
    connect?: MessageWhereUniqueInput | MessageWhereUniqueInput[]
  }

  export type MessageUncheckedCreateNestedManyWithoutThreadInput = {
    create?: XOR<MessageCreateWithoutThreadInput, MessageUncheckedCreateWithoutThreadInput> | MessageCreateWithoutThreadInput[] | MessageUncheckedCreateWithoutThreadInput[]
    connectOrCreate?: MessageCreateOrConnectWithoutThreadInput | MessageCreateOrConnectWithoutThreadInput[]
    createMany?: MessageCreateManyThreadInputEnvelope
    connect?: MessageWhereUniqueInput | MessageWhereUniqueInput[]
  }

  export type MessageUpdateManyWithoutThreadNestedInput = {
    create?: XOR<MessageCreateWithoutThreadInput, MessageUncheckedCreateWithoutThreadInput> | MessageCreateWithoutThreadInput[] | MessageUncheckedCreateWithoutThreadInput[]
    connectOrCreate?: MessageCreateOrConnectWithoutThreadInput | MessageCreateOrConnectWithoutThreadInput[]
    upsert?: MessageUpsertWithWhereUniqueWithoutThreadInput | MessageUpsertWithWhereUniqueWithoutThreadInput[]
    createMany?: MessageCreateManyThreadInputEnvelope
    set?: MessageWhereUniqueInput | MessageWhereUniqueInput[]
    disconnect?: MessageWhereUniqueInput | MessageWhereUniqueInput[]
    delete?: MessageWhereUniqueInput | MessageWhereUniqueInput[]
    connect?: MessageWhereUniqueInput | MessageWhereUniqueInput[]
    update?: MessageUpdateWithWhereUniqueWithoutThreadInput | MessageUpdateWithWhereUniqueWithoutThreadInput[]
    updateMany?: MessageUpdateManyWithWhereWithoutThreadInput | MessageUpdateManyWithWhereWithoutThreadInput[]
    deleteMany?: MessageScalarWhereInput | MessageScalarWhereInput[]
  }

  export type MessageUncheckedUpdateManyWithoutThreadNestedInput = {
    create?: XOR<MessageCreateWithoutThreadInput, MessageUncheckedCreateWithoutThreadInput> | MessageCreateWithoutThreadInput[] | MessageUncheckedCreateWithoutThreadInput[]
    connectOrCreate?: MessageCreateOrConnectWithoutThreadInput | MessageCreateOrConnectWithoutThreadInput[]
    upsert?: MessageUpsertWithWhereUniqueWithoutThreadInput | MessageUpsertWithWhereUniqueWithoutThreadInput[]
    createMany?: MessageCreateManyThreadInputEnvelope
    set?: MessageWhereUniqueInput | MessageWhereUniqueInput[]
    disconnect?: MessageWhereUniqueInput | MessageWhereUniqueInput[]
    delete?: MessageWhereUniqueInput | MessageWhereUniqueInput[]
    connect?: MessageWhereUniqueInput | MessageWhereUniqueInput[]
    update?: MessageUpdateWithWhereUniqueWithoutThreadInput | MessageUpdateWithWhereUniqueWithoutThreadInput[]
    updateMany?: MessageUpdateManyWithWhereWithoutThreadInput | MessageUpdateManyWithWhereWithoutThreadInput[]
    deleteMany?: MessageScalarWhereInput | MessageScalarWhereInput[]
  }

  export type ThreadCreateNestedOneWithoutMessagesInput = {
    create?: XOR<ThreadCreateWithoutMessagesInput, ThreadUncheckedCreateWithoutMessagesInput>
    connectOrCreate?: ThreadCreateOrConnectWithoutMessagesInput
    connect?: ThreadWhereUniqueInput
  }

  export type ThreadUpdateOneRequiredWithoutMessagesNestedInput = {
    create?: XOR<ThreadCreateWithoutMessagesInput, ThreadUncheckedCreateWithoutMessagesInput>
    connectOrCreate?: ThreadCreateOrConnectWithoutMessagesInput
    upsert?: ThreadUpsertWithoutMessagesInput
    connect?: ThreadWhereUniqueInput
    update?: XOR<XOR<ThreadUpdateToOneWithWhereWithoutMessagesInput, ThreadUpdateWithoutMessagesInput>, ThreadUncheckedUpdateWithoutMessagesInput>
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type HealthTestResultCreateWithoutTest_defInput = {
    id?: string
    timestamp?: Date | string
    status: string
    latency_ms: number
    error_message?: string | null
    ai_analysis?: string | null
    logs?: string | null
    run?: HealthCheckRunCreateNestedOneWithoutResultsInput
  }

  export type HealthTestResultUncheckedCreateWithoutTest_defInput = {
    id?: string
    timestamp?: Date | string
    status: string
    latency_ms: number
    error_message?: string | null
    ai_analysis?: string | null
    logs?: string | null
    run_id?: string | null
  }

  export type HealthTestResultCreateOrConnectWithoutTest_defInput = {
    where: HealthTestResultWhereUniqueInput
    create: XOR<HealthTestResultCreateWithoutTest_defInput, HealthTestResultUncheckedCreateWithoutTest_defInput>
  }

  export type HealthTestResultCreateManyTest_defInputEnvelope = {
    data: HealthTestResultCreateManyTest_defInput | HealthTestResultCreateManyTest_defInput[]
  }

  export type HealthTestResultUpsertWithWhereUniqueWithoutTest_defInput = {
    where: HealthTestResultWhereUniqueInput
    update: XOR<HealthTestResultUpdateWithoutTest_defInput, HealthTestResultUncheckedUpdateWithoutTest_defInput>
    create: XOR<HealthTestResultCreateWithoutTest_defInput, HealthTestResultUncheckedCreateWithoutTest_defInput>
  }

  export type HealthTestResultUpdateWithWhereUniqueWithoutTest_defInput = {
    where: HealthTestResultWhereUniqueInput
    data: XOR<HealthTestResultUpdateWithoutTest_defInput, HealthTestResultUncheckedUpdateWithoutTest_defInput>
  }

  export type HealthTestResultUpdateManyWithWhereWithoutTest_defInput = {
    where: HealthTestResultScalarWhereInput
    data: XOR<HealthTestResultUpdateManyMutationInput, HealthTestResultUncheckedUpdateManyWithoutTest_defInput>
  }

  export type HealthTestResultScalarWhereInput = {
    AND?: HealthTestResultScalarWhereInput | HealthTestResultScalarWhereInput[]
    OR?: HealthTestResultScalarWhereInput[]
    NOT?: HealthTestResultScalarWhereInput | HealthTestResultScalarWhereInput[]
    id?: StringFilter<"HealthTestResult"> | string
    test_def_id?: StringNullableFilter<"HealthTestResult"> | string | null
    timestamp?: DateTimeFilter<"HealthTestResult"> | Date | string
    status?: StringFilter<"HealthTestResult"> | string
    latency_ms?: IntFilter<"HealthTestResult"> | number
    error_message?: StringNullableFilter<"HealthTestResult"> | string | null
    ai_analysis?: StringNullableFilter<"HealthTestResult"> | string | null
    logs?: StringNullableFilter<"HealthTestResult"> | string | null
    run_id?: StringNullableFilter<"HealthTestResult"> | string | null
  }

  export type HealthTestDefinitionCreateWithoutResultsInput = {
    id?: string
    name: string
    target_url?: string | null
    method?: string
    expected_status?: number
    frequency_cron?: string | null
    critical_level?: string
    is_active?: boolean
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type HealthTestDefinitionUncheckedCreateWithoutResultsInput = {
    id?: string
    name: string
    target_url?: string | null
    method?: string
    expected_status?: number
    frequency_cron?: string | null
    critical_level?: string
    is_active?: boolean
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type HealthTestDefinitionCreateOrConnectWithoutResultsInput = {
    where: HealthTestDefinitionWhereUniqueInput
    create: XOR<HealthTestDefinitionCreateWithoutResultsInput, HealthTestDefinitionUncheckedCreateWithoutResultsInput>
  }

  export type HealthCheckRunCreateWithoutResultsInput = {
    id: string
    timestamp: Date | string
    trigger_type: string
    overall_status: string
    duration_ms: number
    meta?: string | null
  }

  export type HealthCheckRunUncheckedCreateWithoutResultsInput = {
    id: string
    timestamp: Date | string
    trigger_type: string
    overall_status: string
    duration_ms: number
    meta?: string | null
  }

  export type HealthCheckRunCreateOrConnectWithoutResultsInput = {
    where: HealthCheckRunWhereUniqueInput
    create: XOR<HealthCheckRunCreateWithoutResultsInput, HealthCheckRunUncheckedCreateWithoutResultsInput>
  }

  export type HealthTestDefinitionUpsertWithoutResultsInput = {
    update: XOR<HealthTestDefinitionUpdateWithoutResultsInput, HealthTestDefinitionUncheckedUpdateWithoutResultsInput>
    create: XOR<HealthTestDefinitionCreateWithoutResultsInput, HealthTestDefinitionUncheckedCreateWithoutResultsInput>
    where?: HealthTestDefinitionWhereInput
  }

  export type HealthTestDefinitionUpdateToOneWithWhereWithoutResultsInput = {
    where?: HealthTestDefinitionWhereInput
    data: XOR<HealthTestDefinitionUpdateWithoutResultsInput, HealthTestDefinitionUncheckedUpdateWithoutResultsInput>
  }

  export type HealthTestDefinitionUpdateWithoutResultsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    target_url?: NullableStringFieldUpdateOperationsInput | string | null
    method?: StringFieldUpdateOperationsInput | string
    expected_status?: IntFieldUpdateOperationsInput | number
    frequency_cron?: NullableStringFieldUpdateOperationsInput | string | null
    critical_level?: StringFieldUpdateOperationsInput | string
    is_active?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type HealthTestDefinitionUncheckedUpdateWithoutResultsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    target_url?: NullableStringFieldUpdateOperationsInput | string | null
    method?: StringFieldUpdateOperationsInput | string
    expected_status?: IntFieldUpdateOperationsInput | number
    frequency_cron?: NullableStringFieldUpdateOperationsInput | string | null
    critical_level?: StringFieldUpdateOperationsInput | string
    is_active?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type HealthCheckRunUpsertWithoutResultsInput = {
    update: XOR<HealthCheckRunUpdateWithoutResultsInput, HealthCheckRunUncheckedUpdateWithoutResultsInput>
    create: XOR<HealthCheckRunCreateWithoutResultsInput, HealthCheckRunUncheckedCreateWithoutResultsInput>
    where?: HealthCheckRunWhereInput
  }

  export type HealthCheckRunUpdateToOneWithWhereWithoutResultsInput = {
    where?: HealthCheckRunWhereInput
    data: XOR<HealthCheckRunUpdateWithoutResultsInput, HealthCheckRunUncheckedUpdateWithoutResultsInput>
  }

  export type HealthCheckRunUpdateWithoutResultsInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    trigger_type?: StringFieldUpdateOperationsInput | string
    overall_status?: StringFieldUpdateOperationsInput | string
    duration_ms?: IntFieldUpdateOperationsInput | number
    meta?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type HealthCheckRunUncheckedUpdateWithoutResultsInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    trigger_type?: StringFieldUpdateOperationsInput | string
    overall_status?: StringFieldUpdateOperationsInput | string
    duration_ms?: IntFieldUpdateOperationsInput | number
    meta?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type HealthTestResultCreateWithoutRunInput = {
    id?: string
    timestamp?: Date | string
    status: string
    latency_ms: number
    error_message?: string | null
    ai_analysis?: string | null
    logs?: string | null
    test_def?: HealthTestDefinitionCreateNestedOneWithoutResultsInput
  }

  export type HealthTestResultUncheckedCreateWithoutRunInput = {
    id?: string
    test_def_id?: string | null
    timestamp?: Date | string
    status: string
    latency_ms: number
    error_message?: string | null
    ai_analysis?: string | null
    logs?: string | null
  }

  export type HealthTestResultCreateOrConnectWithoutRunInput = {
    where: HealthTestResultWhereUniqueInput
    create: XOR<HealthTestResultCreateWithoutRunInput, HealthTestResultUncheckedCreateWithoutRunInput>
  }

  export type HealthTestResultCreateManyRunInputEnvelope = {
    data: HealthTestResultCreateManyRunInput | HealthTestResultCreateManyRunInput[]
  }

  export type HealthTestResultUpsertWithWhereUniqueWithoutRunInput = {
    where: HealthTestResultWhereUniqueInput
    update: XOR<HealthTestResultUpdateWithoutRunInput, HealthTestResultUncheckedUpdateWithoutRunInput>
    create: XOR<HealthTestResultCreateWithoutRunInput, HealthTestResultUncheckedCreateWithoutRunInput>
  }

  export type HealthTestResultUpdateWithWhereUniqueWithoutRunInput = {
    where: HealthTestResultWhereUniqueInput
    data: XOR<HealthTestResultUpdateWithoutRunInput, HealthTestResultUncheckedUpdateWithoutRunInput>
  }

  export type HealthTestResultUpdateManyWithWhereWithoutRunInput = {
    where: HealthTestResultScalarWhereInput
    data: XOR<HealthTestResultUpdateManyMutationInput, HealthTestResultUncheckedUpdateManyWithoutRunInput>
  }

  export type MessageCreateWithoutThreadInput = {
    id?: string
    role: string
    content: string
    metadata?: string | null
    createdAt?: Date | string
  }

  export type MessageUncheckedCreateWithoutThreadInput = {
    id?: string
    role: string
    content: string
    metadata?: string | null
    createdAt?: Date | string
  }

  export type MessageCreateOrConnectWithoutThreadInput = {
    where: MessageWhereUniqueInput
    create: XOR<MessageCreateWithoutThreadInput, MessageUncheckedCreateWithoutThreadInput>
  }

  export type MessageCreateManyThreadInputEnvelope = {
    data: MessageCreateManyThreadInput | MessageCreateManyThreadInput[]
  }

  export type MessageUpsertWithWhereUniqueWithoutThreadInput = {
    where: MessageWhereUniqueInput
    update: XOR<MessageUpdateWithoutThreadInput, MessageUncheckedUpdateWithoutThreadInput>
    create: XOR<MessageCreateWithoutThreadInput, MessageUncheckedCreateWithoutThreadInput>
  }

  export type MessageUpdateWithWhereUniqueWithoutThreadInput = {
    where: MessageWhereUniqueInput
    data: XOR<MessageUpdateWithoutThreadInput, MessageUncheckedUpdateWithoutThreadInput>
  }

  export type MessageUpdateManyWithWhereWithoutThreadInput = {
    where: MessageScalarWhereInput
    data: XOR<MessageUpdateManyMutationInput, MessageUncheckedUpdateManyWithoutThreadInput>
  }

  export type MessageScalarWhereInput = {
    AND?: MessageScalarWhereInput | MessageScalarWhereInput[]
    OR?: MessageScalarWhereInput[]
    NOT?: MessageScalarWhereInput | MessageScalarWhereInput[]
    id?: StringFilter<"Message"> | string
    threadId?: StringFilter<"Message"> | string
    role?: StringFilter<"Message"> | string
    content?: StringFilter<"Message"> | string
    metadata?: StringNullableFilter<"Message"> | string | null
    createdAt?: DateTimeFilter<"Message"> | Date | string
  }

  export type ThreadCreateWithoutMessagesInput = {
    id?: string
    title?: string | null
    agentId: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ThreadUncheckedCreateWithoutMessagesInput = {
    id?: string
    title?: string | null
    agentId: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ThreadCreateOrConnectWithoutMessagesInput = {
    where: ThreadWhereUniqueInput
    create: XOR<ThreadCreateWithoutMessagesInput, ThreadUncheckedCreateWithoutMessagesInput>
  }

  export type ThreadUpsertWithoutMessagesInput = {
    update: XOR<ThreadUpdateWithoutMessagesInput, ThreadUncheckedUpdateWithoutMessagesInput>
    create: XOR<ThreadCreateWithoutMessagesInput, ThreadUncheckedCreateWithoutMessagesInput>
    where?: ThreadWhereInput
  }

  export type ThreadUpdateToOneWithWhereWithoutMessagesInput = {
    where?: ThreadWhereInput
    data: XOR<ThreadUpdateWithoutMessagesInput, ThreadUncheckedUpdateWithoutMessagesInput>
  }

  export type ThreadUpdateWithoutMessagesInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: NullableStringFieldUpdateOperationsInput | string | null
    agentId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ThreadUncheckedUpdateWithoutMessagesInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: NullableStringFieldUpdateOperationsInput | string | null
    agentId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type HealthTestResultCreateManyTest_defInput = {
    id?: string
    timestamp?: Date | string
    status: string
    latency_ms: number
    error_message?: string | null
    ai_analysis?: string | null
    logs?: string | null
    run_id?: string | null
  }

  export type HealthTestResultUpdateWithoutTest_defInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    latency_ms?: IntFieldUpdateOperationsInput | number
    error_message?: NullableStringFieldUpdateOperationsInput | string | null
    ai_analysis?: NullableStringFieldUpdateOperationsInput | string | null
    logs?: NullableStringFieldUpdateOperationsInput | string | null
    run?: HealthCheckRunUpdateOneWithoutResultsNestedInput
  }

  export type HealthTestResultUncheckedUpdateWithoutTest_defInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    latency_ms?: IntFieldUpdateOperationsInput | number
    error_message?: NullableStringFieldUpdateOperationsInput | string | null
    ai_analysis?: NullableStringFieldUpdateOperationsInput | string | null
    logs?: NullableStringFieldUpdateOperationsInput | string | null
    run_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type HealthTestResultUncheckedUpdateManyWithoutTest_defInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    latency_ms?: IntFieldUpdateOperationsInput | number
    error_message?: NullableStringFieldUpdateOperationsInput | string | null
    ai_analysis?: NullableStringFieldUpdateOperationsInput | string | null
    logs?: NullableStringFieldUpdateOperationsInput | string | null
    run_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type HealthTestResultCreateManyRunInput = {
    id?: string
    test_def_id?: string | null
    timestamp?: Date | string
    status: string
    latency_ms: number
    error_message?: string | null
    ai_analysis?: string | null
    logs?: string | null
  }

  export type HealthTestResultUpdateWithoutRunInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    latency_ms?: IntFieldUpdateOperationsInput | number
    error_message?: NullableStringFieldUpdateOperationsInput | string | null
    ai_analysis?: NullableStringFieldUpdateOperationsInput | string | null
    logs?: NullableStringFieldUpdateOperationsInput | string | null
    test_def?: HealthTestDefinitionUpdateOneWithoutResultsNestedInput
  }

  export type HealthTestResultUncheckedUpdateWithoutRunInput = {
    id?: StringFieldUpdateOperationsInput | string
    test_def_id?: NullableStringFieldUpdateOperationsInput | string | null
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    latency_ms?: IntFieldUpdateOperationsInput | number
    error_message?: NullableStringFieldUpdateOperationsInput | string | null
    ai_analysis?: NullableStringFieldUpdateOperationsInput | string | null
    logs?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type HealthTestResultUncheckedUpdateManyWithoutRunInput = {
    id?: StringFieldUpdateOperationsInput | string
    test_def_id?: NullableStringFieldUpdateOperationsInput | string | null
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    latency_ms?: IntFieldUpdateOperationsInput | number
    error_message?: NullableStringFieldUpdateOperationsInput | string | null
    ai_analysis?: NullableStringFieldUpdateOperationsInput | string | null
    logs?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type MessageCreateManyThreadInput = {
    id?: string
    role: string
    content: string
    metadata?: string | null
    createdAt?: Date | string
  }

  export type MessageUpdateWithoutThreadInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    metadata?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MessageUncheckedUpdateWithoutThreadInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    metadata?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MessageUncheckedUpdateManyWithoutThreadInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    metadata?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Aliases for legacy arg types
   */
    /**
     * @deprecated Use HealthTestDefinitionCountOutputTypeDefaultArgs instead
     */
    export type HealthTestDefinitionCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = HealthTestDefinitionCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use HealthCheckRunCountOutputTypeDefaultArgs instead
     */
    export type HealthCheckRunCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = HealthCheckRunCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ThreadCountOutputTypeDefaultArgs instead
     */
    export type ThreadCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ThreadCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use UserDefaultArgs instead
     */
    export type UserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = UserDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ConfigDefaultArgs instead
     */
    export type ConfigArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ConfigDefaultArgs<ExtArgs>
    /**
     * @deprecated Use HealthTestDefinitionDefaultArgs instead
     */
    export type HealthTestDefinitionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = HealthTestDefinitionDefaultArgs<ExtArgs>
    /**
     * @deprecated Use HealthTestResultDefaultArgs instead
     */
    export type HealthTestResultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = HealthTestResultDefaultArgs<ExtArgs>
    /**
     * @deprecated Use HealthIncidentDefaultArgs instead
     */
    export type HealthIncidentArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = HealthIncidentDefaultArgs<ExtArgs>
    /**
     * @deprecated Use HealthCheckRunDefaultArgs instead
     */
    export type HealthCheckRunArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = HealthCheckRunDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ThreadDefaultArgs instead
     */
    export type ThreadArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ThreadDefaultArgs<ExtArgs>
    /**
     * @deprecated Use MessageDefaultArgs instead
     */
    export type MessageArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = MessageDefaultArgs<ExtArgs>
    /**
     * @deprecated Use AgentLogDefaultArgs instead
     */
    export type AgentLogArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = AgentLogDefaultArgs<ExtArgs>
    /**
     * @deprecated Use MemoryDefaultArgs instead
     */
    export type MemoryArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = MemoryDefaultArgs<ExtArgs>
    /**
     * @deprecated Use TemplateProjectDefaultArgs instead
     */
    export type TemplateProjectArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = TemplateProjectDefaultArgs<ExtArgs>
    /**
     * @deprecated Use AnalyzerRunDefaultArgs instead
     */
    export type AnalyzerRunArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = AnalyzerRunDefaultArgs<ExtArgs>
    /**
     * @deprecated Use DetectionDefaultArgs instead
     */
    export type DetectionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = DetectionDefaultArgs<ExtArgs>
    /**
     * @deprecated Use RepoInstructionDefaultArgs instead
     */
    export type RepoInstructionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = RepoInstructionDefaultArgs<ExtArgs>

  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}