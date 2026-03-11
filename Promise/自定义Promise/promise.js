// 初始结构搭建
// 覆盖原有的Promise
function Promise(executor) {
    // 添加属性
    this.PromiseState = 'pending';
    this.PromiseResult = null;
    this.callbacks = [];
    // resolve 函数
    const resolve = (data) => {
        // 判断状态
        if (this.PromiseState !== 'pending') return;
        // 修改对象的状态（promiseState）
        this.PromiseState = 'fulfilled';   // resolved
        // 设置对象结果值（promiseResult）
        this.PromiseResult = data;
        // 调用成功的回调函数
        setTimeout(() => {
            this.callbacks.forEach(item => {
                item.onResolved(data);
            });
        })
    }
    // reject 函数
    const reject = (data) => {
        // 判断状态
        if (this.PromiseState !== 'pending') return;
        // 修改对象的状态（promiseState）
        this.PromiseState = 'rejectd';   // rejectd
        // 设置对象结果值（promiseResult）
        this.PromiseResult = data;
        // 调用失败的回调函数
        setTimeout(() => {
            this.callbacks.forEach(item => {
                item.onRejected(data);
            });
        })
    }
    try {
        // 同步调用（执行器函数）
        executor(resolve, reject);
    } catch (e) {
        // 修改 promise 对象状态为 失败
        reject(e);
    }

}
// 添加 then 方法
Promise.prototype.then = function (onResolved, onRejected) {
    // 判断回调函数参数
    if (typeof onRejected !== 'function') {
        onRejected = reason => {
            throw reason;
        }
    }
    if (typeof onResolved !== 'function') {
        onResolved = value => value;
    }
    return new Promise((resolve, reject) => {
        // 封装函数
        const callback = (type) => {
            try {
                // 获取回调函数的执行结果
                let result = type(this.PromiseResult);
                // 判断
                if (result instanceof Promise) {
                    // 如果是 Promise 类型的对象
                    result.then(v => {
                        resolve(v);
                    }, r => {
                        reject(r)
                    })
                } else {
                    // 结果的对象状态为 成功
                    resolve(result);
                }
            } catch (e) {
                reject(e);
            }
        }
        // 调用回调函数 PromiseState
        if (this.PromiseState === 'fulfilled') {
            setTimeout(() => {
                callback(onResolved);
            })
        }
        if (this.PromiseState == 'rejected') {
            setTimeout(() => {
                callback(onRejected);
            })
        }
        // 判断 pending 状态
        if (this.PromiseState === 'pending') {
            // 保存回调函数
            this.callbacks.push({
                onResolved: () => {
                    callback(onResolved)
                },
                onRejected: () => {
                    callback(onRejected)
                }
            })
        }
    })
}
// 添加 catch 方法
Promise.prototype.catch = function (onRejected) {
    return this.then(undefined, onRejected);
}
// 添加resolve 方法
Promise.resolve = function (value) {
    // 返回promise对象
    return new Promise((resolve, reject) => {
        if (value instanceof Promise) {
            value.then(v => {
                resolve(v);
            }, r => {
                reject(r);
            })
        } else {
            // 状态设置为成功
            resolve(value);
        }
    })
}
// 添加 reject 方法
Promise.reject = function (reason) {
    return new Promise((resolve, reject) => {
        reject(reason)
    })
}
// 添加 all 方法
Promise.all = function (promises) {
    // 返回结果为promises对象
    return new Promise((resolve, reject) => {
        // 声明变量
        let count = 0;
        let arr = [];
        // 遍历
        for (let i = 0; i < promises.length; i++) {
            promises[i].then(v => {
                // 得知对象的状态是成功
                // 每个promise对象 都成功
                count++;
                // 将当前promises对象成功的结果 存入到数组中
                arr[i] = v;
                // 判断
                if (count === promises.length) {
                    // 修改状态
                    resolve(arr);
                }
            }, r => {
                reject(r);
            })
        }
    })
}
// 添加 race 方法
Promise.race = function (promises) {
    return new Promise((resolve, reject) => {
        for (let i = 0; i < promises.length; i++) {
            promises[i].then(v => {
                // 修改返回对象的状态为 成功
                resolve(v);
            }, r => {
                // 修改返回对象的状态为 失败
                reject(r);
            })
        }
    })
}
