window.onload = function () {
    let swiperWrapper = document.querySelector('.swiper-wrapper');
    apiHttp.getBanner()
        .then(res => {
            console.log(res.banners);
            res.banners.forEach(value => {
                console.log(value);
                let oItem = document.createElement('div');
                oItem.className = 'swiper-slide';
                oItem.innerHTML = `<img src="${value.pic}" alt="">
              <span style="background-color:${value.titleColor};">${value.typeTitle}</span>`;
                swiperWrapper.appendChild(oItem);
            });
            let mySwiper = new Swiper ('.swiper-container', {
                loop: true, // 循环模式选项
                autoplay: {
                    delay: 1000,//1秒切换一次
                    disableOnInteraction: false
                },
                // 如果需要分页器
                pagination: {
                    el: '.swiper-pagination',
                    bulletClass : 'my-bullet',//需设置.my-bullet样式
                    bulletActiveClass: 'my-bullet-active',
                },

               /* // 如果需要前进后退按钮
                navigation: {
                    nextEl: '.swiper-button-next',
                    prevEl: '.swiper-button-prev',
                },

                // 如果需要滚动条
                scrollbar: {
                    el: '.swiper-scrollbar',
                },*/
            })
        })
        .catch(err => {
            console.log(err);
        });


};
