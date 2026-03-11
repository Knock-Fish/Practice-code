(function () {
    class Http {
        static get(url='', data={}) {
            return new Promise((resolve, reject) => {
                axios.get(url, {
                    params: data
                }).then(res => {
                    resolve(res.data)
                }).catch(err => {
                    reject(err)
                })
            })
        }
        static post(url='', data={}) {
            return new Promise((resolve, reject) => {
                axios.get(url, data).then(res => {
                    resolve(res.data)
                }).catch(err => {
                    reject(err)
                })
            })
        }
    }

    class apiHttp {
        static getBanner() {
            return Http.get('http://127.0.0.1:3000/banner', {
                type: 2
            })
        }
    }

    window.apiHttp = apiHttp;
})();
