# JavaScript Promise 与常用 API

- 分类：JavaScript / 异步编程。
- 日期：2026-11-05。
- 状态：整理及基础行为验证；不代表所有 API 已独立实践。
- 项目实例：src/lib/server/tasks.ts 中 Promise.all 同时等待分页列表与总数查询。

## 1. 先分清状态和业务结果

| 状态 | 含义 |
| --- | --- |
| pending | 等待中 |
| fulfilled | 已成功兑现，有一个结果值 |
| rejected | 已拒绝，有一个拒绝原因 |

fulfilled/rejected 合称 settled（已敲定）。Promise 敲定后不能再次改变状态。
resolve 还可能接收另一个 Promise/thenable，并跟随其最终结果，所以不能把“调用 resolve”简单等同于“立刻 fulfilled”。

```js
Promise.resolve({ success: false }); // fulfilled，业务数据表示失败
Promise.reject(new Error("请求失败")); // rejected
```

Promise 不会根据 success:false 或 HTTP 状态码自动拒绝。fetch 收到 HTTP 400/500 通常仍兑现 Response，业务代码需要检查 response.ok。
new Promise 的执行器立即同步执行；then/catch/finally 的处理回调通过异步微任务运行。Promise 本身不保证开启线程或加速同步计算。

## 2. 四个组合 API：最重要的对比

| API | 何时成功兑现 | 何时拒绝 | 最终拿到什么 | 使用场景 |
| --- | --- | --- | --- | --- |
| Promise.all | 所有输入兑现 | 任一输入拒绝 | 成功值数组；失败时是拒绝原因 | 列表与总数缺一不可 |
| Promise.allSettled | 所有输入都敲定，不论成功失败 | 正常输入中的单项拒绝不会导致整体拒绝 | 每项的 status + value/reason 数组 | 多项独立任务，分别展示成败 |
| Promise.race | 最先敲定的输入兑现 | 最先敲定的输入拒绝 | 那一项的值或拒绝原因 | 请求与超时竞争 |
| Promise.any | 任意一个输入兑现 | 所有输入都拒绝 | 第一个成功值；全失败则 AggregateError | 多个备用来源，取第一个成功结果 |

以上传入正常数组为前提；例如迭代器本身抛错，allSettled 也可能拒绝，不是“任何情况下都绝不失败”。

```text
A：100ms 后成功
B：10ms 后失败
C：200ms 后成功

all        → B 失败后，整体拒绝
allSettled → 等完 A/B/C，得到各自成败
race       → B 最快，整体拒绝
any        → 忽略 B 的拒绝，A 最先成功，整体兑现为 A
```

all/allSettled 的结果数组按输入顺序，不按完成时间。any 全失败时 AggregateError.errors 同样按输入顺序排列。
all 的拒绝原因来自最先触发整体拒绝的输入，不保证是数组中排在最前的失败项。

## 3. Promise.all：失败时没有部分结果数组

```js
try {
  const results = await Promise.all([
    Promise.resolve("A 成功"),
    Promise.reject(new Error("B 失败")),
  ]);
  // 上面拒绝时，不会执行到这里，也不会完成 results 赋值
} catch (error) {
  console.log(error.message); // B 失败
}
```

拒绝原因可以是任何 JS 值，不一定是 Error；实际项目优先使用 Error，便于保留信息与调用栈。

## 4. Promise.allSettled：分别拿到每项状态

```js
const results = await Promise.allSettled([
  Promise.resolve("A 成功"),
  Promise.reject(new Error("B 失败")),
]);

for (const result of results) {
  if (result.status === "fulfilled") {
    console.log(result.value);
  } else {
    console.log(result.reason);
  }
}
```

其结构为：

```js
[
  { status: "fulfilled", value: "A 成功" },
  { status: "rejected", reason: new Error("B 失败") },
]
```

## 5. 创建或转换结果

| 写法 | 作用 |
| --- | --- |
| new Promise((resolve, reject) => ...) | 把回调式操作封装为 Promise |
| Promise.resolve(value) | 将值转为 Promise；传入 Promise/thenable 时跟随其结果 |
| Promise.reject(reason) | 创建以该原因拒绝的 Promise |

```js
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
await delay(100);
```

执行器的 resolve/reject 只有第一次有效调用能决定后续结果，不会重复敲定。但之后的普通代码仍会继续执行，需要停止函数时仍应 return。
注意 Promise.reject(promise) 的原因就是该 promise 对象，并不像 resolve 那样跟随它。

## 6. then / catch / finally：实例方法

```js
getTasks()
  .then(tasks => tasks.length)
  .catch(error => {
    console.error(error);
    return 0;
  })
  .finally(() => {
    // 清理 loading 等状态
  });
```

- then(onFulfilled, onRejected)：处理对应分支，返回一个新的 Promise。
- 回调返回普通值：下一个 Promise 以该值兑现；返回 Promise：跟随它；抛错：下一个 Promise 拒绝。
- catch(onRejected)：处理拒绝。回调正常返回值（包括 undefined）通常会将该分支转为兑现；需要继续失败则重新 throw。
- finally(onFinally)：敲定后清理，不接收成功值或拒绝原因。通常透传原结果；如果自己抛错或返回拒绝的 Promise，则覆盖原结果为失败。
- 不要在 finally 中随意抛错，否则可能掩盖原错误。

## 7. async / await：与 Promise 的关系

async 函数总是返回 Promise；return 值使其兑现，未捕获异常使其拒绝。
await 遇到拒绝会在当前位置抛出拒绝原因，可用 try/catch 处理。

```js
async function handle(fn) {
  try {
    return await fn(); // 等待拒绝，使当前 catch 能捕获
  } catch (error) {
    return { error: "处理失败" };
  }
}
```

对比 return fn()：直接返回 Promise，后续异步拒绝不会进入当前 catch。同步调用 fn() 时抛出的错误则仍可捕获，两者不要混淆。
async 函数返回 { tasks: queryPromise }，不会自动等待对象属性；应先 await 查询，再构造对象。

## 8. 较新 API：先认识，用前检查运行环境

| API | 作用 |
| --- | --- |
| Promise.withResolvers() | 返回 { promise, resolve, reject }，便于把敲定操作交给外部事件 |
| Promise.try(fn, ...args) | 同步调用 fn，将返回值、同步异常或返回的 Promise 统一转换为 Promise 结果 |

它们不是当前项目的必要依赖。浏览器、Node.js、TypeScript 类型声明的支持范围需分别核对。
Promise.resolve(fn()) 不能捕获 fn 在调用时已经同步抛出的异常；Promise.try 可处理这类情况。Promise.resolve().then(fn) 也可转换同步异常，但 fn 在微任务中调用，时机不同。

## 9. 易错点速查

1. 标准 Promise 没有 once 方法。可能混淆了 race/any，或事件系统的 once；需要按实际来源判断。
2. 组合方法等待传入的 Promise/值，不会自动调用传入的函数。Promise.all([getTasks]) 不等于 Promise.all([getTasks()])。
3. 任意组合方法敲定，都不会自动取消其余底层操作。取消 fetch 通常需要 AbortController。
4. race 超时不会自动终止原请求；如果需要终止，须配合取消机制。
5. Promise.all 失败不回滚数据库写入；事务与异步结果聚合是不同机制。
6. 单项 catch 吞掉错误并返回默认值后，all 看到的是成功兑现的结果，不会再按原错误拒绝。
7. 多个已经发起的请求可以并发等待，不表示 JS 同步代码变成多线程。

空数组行为：all([]) 和 allSettled([]) 兑现为空数组；any([]) 拒绝为 AggregateError；race([]) 保持 pending。即使 Promise 已敲定，then 回调也不在当前同步语句中执行。

## 10. 项目联系与自测

分页列表和 total 都必须拿到，使用 all；允许多个独立模块部分失败时，可考虑 allSettled。
withAuth 使用 return await fn(...)，把异步业务错误交给当前 catch。

1. 最快完成的是失败项，race 与 any 各自怎样处理？
2. all 的结果按完成顺序还是输入顺序？
3. 返回 {success:false} 会不会让 all 拒绝？
4. catch 返回默认值后，下游还一定进入 catch 吗？
5. all 失败后，已经写入的数据库记录会不会自动撤销？

## 来源与更新

- [ECMAScript Promise 规范](https://tc39.es/ecma262/multipage/control-abstraction-objects.html#sec-promise-objects)
- [MDN Promise](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)
- [MDN Promise.all](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all)
- [MDN Promise.any](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/any)
- [知识库目录](../../KNOWLEDGE_REVIEW.md)

2026-11-05：结合分页并行查询、withAuth 异步错误捕获和事务区别整理。
