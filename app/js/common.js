var allLazyLoad = [...document.querySelectorAll('.lazyload')];

function allLozadImg() {
    allLazyLoad.forEach((el) => {
        var observer = lozad(el);
        observer.observe();
        el.addEventListener('load', () => {
            el.classList.add('is-loaded')
        })

    })
}

allLozadImg();

$(window).scroll(function (e) {
    $el = $('.header');
    $el.toggleClass('header-fixed', $(this).scrollTop() > 32);
});
let hh = $('header').outerHeight();

function updateHeaderHeight() {
    hh = $('header').outerHeight();
    document.body.style.setProperty('--headerheight', `${hh}px`);
}

updateHeaderHeight();
window.addEventListener('resize', updateHeaderHeight);

$('.single-faq__head').click(function () {
    // $(this).closest('.single-faq').toggleClass(' open ');
    //$(this).siblings().removeClass(' active ');

    if ($(this).closest('.single-faq').hasClass('open')) {
        $(this).closest('.single-faq').find('.single-faq__cont').stop().slideUp();
        $(this).closest('.single-faq').removeClass('open');
    } else {
        $(this).closest('.faq-owner').find('.single-faq__cont').stop().slideUp();
        $(this).closest('.faq-owner').find('.single-faq').removeClass('open');

        $('.single-faq.open').find('.single-faq__cont').stop().slideUp();
        $('.single-faq.open').removeClass('open');

        $(this).closest('.single-faq').find('.single-faq__cont').stop().slideDown();
        $(this).closest('.single-faq').addClass('open');

    }

    return false;
});

var burger = [...document.querySelectorAll('.burger')];
var header = document.querySelector('.header');

function burgerControl() {
    if (burger.length) {
        burger.forEach((btn) => {

            btn.addEventListener('click', () => {
                btn.classList.toggle('active');
                header.classList.toggle('active');
                document.body.classList.toggle('no-scroll')

            })
        })
    }
}

burgerControl();

//marquee
var marqueeContent1 = document.querySelector(".marq-line");

function marqqueFnc1() {
    if (marqueeContent1) {
        let father = document.querySelector('.marq-block');
        var root = document.documentElement;
        var marqueeElementsDisplayed = getComputedStyle(root).getPropertyValue("--marquee-elements-displayed1");

        let widthReal = 0;
        let n = 0;
        let gap = 0;
        if (window.innerWidth < 768) {
            gap = 0;
        }

        let allImg = [...marqueeContent1.querySelectorAll('div .im')];

        allImg.forEach((imgs) => {
            let wd = imgs.offsetWidth;

            widthReal += wd;
            n += 1;
            console.log(n);
            console.log(wd);
        });

        let realWidth = (widthReal / (father.offsetWidth)) * 100;
        console.log(widthReal + ' ' + realWidth + ' ' + father.offsetWidth);
        document.documentElement.style.setProperty('--marquee-width1', `${realWidth}%`);

        root.style.setProperty("--marquee-elements1", marqueeContent1.children.length);

        for (var i = 0; i < marqueeElementsDisplayed; i++) {
            marqueeContent1.appendChild(marqueeContent1.children[i].cloneNode(true));
            marqueeContent1.appendChild(marqueeContent1.children[i].cloneNode(true));
            marqueeContent1.appendChild(marqueeContent1.children[i].cloneNode(true));
        }
    }
}

window.onload = () => {
    marqqueFnc1();
};

//marq


function startFilterTopSlider(mode) {
    let filterTopSlider = [...document.querySelectorAll('.case-slider__slider-wrapper')];

    if (filterTopSlider.length) {
        filterTopSlider.forEach((sld) => {
            let sldCont = sld.querySelector('.swiper');
            let sldNext = sld.querySelector('.slider-btn--next');
            let sldPrev = sld.querySelector('.slider-btn--prev');
            let pagin = sld.querySelector('.dots');

            if (!sldCont) return;

            if (mode === 'update' && sldCont.swiper) {
                sldCont.swiper.destroy(true, true);
            }

            if (mode !== 'update' && sldCont.swiper) return;

            new Swiper(sldCont, {
                loop: true,
                grabCursor: true,
                slidesPerView: 'auto',
                slidesPerGroup: 1,
                speed: 600,
                followFinger: true,
                allowTouchMove: true,
                threshold: false,

                centeredSlides: false,
                touchReleaseOnEdges: false,
                resistance: true,
                resistanceRatio: 0.3,
                cssMode: false,

                navigation: {
                    nextEl: sldNext,
                    prevEl: sldPrev,
                },
                autoplay: false,
                spaceBetween: 14,
                pagination: false,
                autoHeight: true,
                breakpoints: {
                    768: {
                        centeredSlides: true,
                        spaceBetween: 20,
                        autoHeight: false,
                    }
                }
            });
        })
    }
}

startFilterTopSlider();

//video

var player3;

function createVideo(videoBlockId, videoId, btn) {
    player3 = new YT.Player(videoBlockId, {
        videoId: videoId,
        playerVars: {
            // 'autoplay':1,
            'autohide': 1,
            'showinfo': 0,
            'rel': 0,
            'loop': 1,
            'playsinline': 1,
            'fs': 1,
            'allowsInlineMediaPlayback': true,
            'host': 'https://www.youtube-nocookie.com',
        },
        events: {
            'onReady': function (e) {
                // e.target.mute();
                // if ($(window).width() > 991) {

                e.target.playVideo();

                // }
            },

        }
    });
}


let botSlides = [...document.querySelectorAll('.play-btn')];
var player2;

$('body').on('click', '.play-btn', function (e) {

    let btn = this;
    let type = btn.dataset.videoType;
    let id = btn.dataset.videoId;
    let modalVideo = $('.modal-window--video')[0];
    // console.log(modalVideo);
    let videoId = id;
    document.body.classList.add('no-scroll');
    modalVideo.classList.add('visible');

    if (type === 'vimeo') {
        player2 = new Vimeo.Player($('.modal-window--video .video-container').html(
            '<iframe class="video-iframe" allow="autoplay" src="https://player.vimeo.com/video/' +
            videoId +
            '?playsinline=1&autoplay=1&transparent=1&api=1">'
        ));
        player2.play();
        // btn.classList.add('pause');

    } else {
        if (type === 'video') {

            let videoBl = document.createElement('video');
            videoBl.src = id;
            videoBl.playsinline = true;
            videoBl.controls = true;
            modalVideo.querySelector('.video-container').append(videoBl);
            videoBl.play();
        } else {
            if (type === 'drive') {
                $('.modal-window--video .video-container').append('<div class="video-iframe" id="' + videoId + '"><iframe class="video-iframe" allow="autoplay" src="https://drive.google.com/file/d/' +
                    videoId +
                    '/preview"></div>');
            } else {
                $('.modal-window--video .video-container').append('<div class="video-iframe" id="' + videoId + '"></div>');
                createVideo(videoId, videoId, btn);
            }


        }


    }
});
let clsSecModal = [...document.querySelectorAll('.modal-window .cls')];
let backplates = [...document.querySelectorAll('.backplate')];
if (clsSecModal.length) {
    clsSecModal.forEach((btn) => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            btn.closest('.modal-window').classList.remove('visible');
            document.body.classList.remove('no-scroll');
            if (btn.closest('.modal-window').classList.contains('modal-window--video')) {
                btn.closest('.modal-window').querySelector('.video-container').innerHTML = '';
            }
        })
    });
    backplates.forEach((btn) => {
        btn.addEventListener('click', () => {
            btn.closest('.modal-window').classList.remove('visible');
            document.body.classList.remove('no-scroll');
            if (btn.closest('.modal-window').classList.contains('modal-window--video')) {
                btn.closest('.modal-window').querySelector('.video-container').innerHTML = '';
            }

        })
    });
}
//
function check_clear_customers_all() {
    $('.case-slider__list').each(function () {
        var allChecked = true;
        var wrapinputs = $(this);
        $(this).find('input:not(.allselect_customer)').each(function () {
            // console.log(this + ' log this');
            // console.log($(this).prop('checked') + ' prop');

            if ($(this).prop('checked') === false) {
                allChecked = false;
            }
        });
        if (allChecked) {
            $(this).find('.allselect_customer').each(function () {
                $(this).prop('checked', true);
            });
        } else {
            $(this).find('.allselect_customer').each(function () {
                $(this).prop('checked', false);
            });
        }
    });
    setTimeout(() => {
        // приховав
        // filtercustomer_stories_all('filter');
    }, 10);
}

$('.case-slider__list input:not(.allselect_customer)').change(function () {
    check_clear_customers_all();
});
$('.allselect_customer').click(function (e) {
    if ($(this).prop('checked') === true) {
        // console.log('true checked all');
        $(this).closest('.case-slider__list').find('input[type="checkbox"]:not(:checked)').each(function (q) {
            $(this).prop('checked', true);
            if ($(this).closest('.case-slider__list').find('input.filter_story[type="checkbox"]:checked').length - 1 === q) {
                check_clear_customers_all();
            }
        });
    } else {
        // console.log('false checked all');
        $(this).closest('.case-slider__list').find('input.filter_story[type="checkbox"]:checked').each(function (q) {
            $(this).prop('checked', false);
            if ($(this).closest('.case-slider__list').find('input.filter_story[type="checkbox"]:not(:checked)').length - 1 === q) {
                check_clear_customers_all();
            }
        });
    }
});

// control menus

let menuSubChild = [...document.querySelectorAll('.header .menu-item-has-children > a')];
let footerSubChild = [...document.querySelectorAll('.footer-menu > span')];

function controlHeaderSub() {
    if (menuSubChild.length) {
        menuSubChild.forEach((btn) => {

            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                e.preventDefault();
                btn.closest('li').classList.toggle('open');
            });
        })
    }
    if (footerSubChild.length) {
        footerSubChild.forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                e.preventDefault();
                btn.classList.toggle('open');
            })
        })
    }

}

controlHeaderSub();

// control menus

//filter opener

let filterOpener = [...document.querySelectorAll('.case-slider__opener')];

function controlOpenFilter() {
    if (filterOpener.length) {
        filterOpener.forEach((btn) => {
            btn.addEventListener('click', () => {
                btn.classList.toggle('open');
            })
        })
    }
}

controlOpenFilter();
//filter opener

//anim
//add counting number to show delay speed
var counterContainer = [...document.querySelectorAll('.counting-delay')];

function addCoutingDelay() {
    if (counterContainer.length) {
        counterContainer.forEach((cont) => {
            var anims = [...cont.querySelectorAll('.anim')];
            anims.forEach((btn, k) => {
                btn.dataset.animDelay = k * 40;
            })
        })
    }
}

addCoutingDelay();

var animStage = [...document.querySelectorAll('.anim-stage')];

function scrollAnimationsStage() {
    if (animStage.length) {
        var animItems = [...document.querySelectorAll(':scope > *')];

        var observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                // console.log(entry.target);
                var eles = [...entry.target.querySelectorAll(":scope > *")];
                var len = eles.length;

                // console.log(eles);
                if (entry.isIntersecting) {
                    for (var i = 0; i < len; i++) {
                        // console.log(eles[1]);
                        eles[i].style.animationDelay = (entry.target.dataset.animDelay * i) + 'ms';
                        eles[i].style.animationDuration = entry.target.dataset.animDuration + 'ms';
                        eles[i].style.animationName = entry.target.dataset;
                    }
                    observer.unobserve(entry.target);
                }

            })
        }, {threshold: .5})

        animStage.forEach((animate, k) => {
            observer.observe(animate);
        })

    }
}

scrollAnimationsStage();

// scroll animations
var anim = document.querySelectorAll('.anim')

function scrollAnimations() {
    if (anim.length) {
        var observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                var el = entry.target
                if (entry.isIntersecting) {
                    if (el.classList.contains('anim-js')) {

                    } else {
                        el.style.animationDelay = el.dataset.animDelay + 'ms';
                        el.style.animationDuration = el.dataset.animDuration + 'ms';
                        el.style.animationName = el.dataset.anim;
                    }


                    el.classList.add('done');
                    observer.unobserve(entry.target);
                    if (el.classList.contains('number-count')) {
                        // console.log('zuza');
                        counters.forEach(counter);
                    }
                }

            })
        }, {threshold: .5});
        if (window.innerWidth > 991) {
            anim.forEach(animate => {
                observer.observe(animate)
            })
        } else {

            anim.forEach(animate => {
                observer.observe(animate)
            })
        }
    }
}

scrollAnimations();

//


(() => {
    const growthWrap = document.querySelector('.growth-bg');
    if (!growthWrap) return;

    const growthItems = Array.from(growthWrap.querySelectorAll('.growth-bg__item'));
    const growthImgs = Array.from(growthWrap.querySelectorAll('.growth-bg__item img[data-sense]'));

    const growthClamp = (v, a, b) => Math.max(a, Math.min(b, v));

    /* ---------------- SCROLL (items: Y only) ---------------- */
    let growthScrollRaf = null;

    function growthUpdateScroll() {
        growthScrollRaf = null;

        const rect = growthWrap.getBoundingClientRect();
        const vh = window.innerHeight || document.documentElement.clientHeight;

        // 0..1 when section moves through viewport
        const progress = growthClamp((vh - rect.top) / (vh + rect.height), 0, 1);
        const t = (progress - 0.5) * 2; // -1..1

        growthItems.forEach(item => {
            const dir = parseFloat(item.dataset.dir || '0');       // -1 up, 1 down
            const sense = parseFloat(item.dataset.sense || '0');   // px
            const ty = t * dir * sense;

            item.style.transform = `translate3d(0, ${ty}px, 0)`;
        });
    }

    function growthOnScroll() {
        if (growthScrollRaf) return;
        growthScrollRaf = requestAnimationFrame(growthUpdateScroll);
    }

    window.addEventListener('scroll', growthOnScroll, {passive: true});
    window.addEventListener('resize', growthOnScroll);
    growthOnScroll();

    /* ---------------- MOUSE (imgs: X + Y, with invert) ---------------- */
    let growthTargetX = 0, growthTargetY = 0;   // -1..1
    let growthCurX = 0, growthCurY = 0;         // smoothed
    let growthMouseRaf = null;

    function growthUpdateMouse() {
        growthMouseRaf = null;

        // smooth / inertia
        growthCurX += (growthTargetX - growthCurX) * 0.08;
        growthCurY += (growthTargetY - growthCurY) * 0.08;

        growthImgs.forEach(img => {
            const dir = parseFloat(img.dataset.dir || '1');        // 1 normal, -1 invert
            const sense = parseFloat(img.dataset.sense || '0');    // px

            const tx = growthCurX * dir * sense;
            const ty = growthCurY * dir * sense;

            img.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
        });

        // keep animating until we're basically at rest
        if (Math.abs(growthTargetX - growthCurX) > 0.001 || Math.abs(growthTargetY - growthCurY) > 0.001) {
            growthMouseRaf = requestAnimationFrame(growthUpdateMouse);
        }
    }

    function growthOnMove(e) {
        const r = growthWrap.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;   // 0..1
        const y = (e.clientY - r.top) / r.height;  // 0..1

        growthTargetX = (x - 0.5) * 2; // -1..1
        growthTargetY = (y - 0.5) * 2; // -1..1

        if (!growthMouseRaf) growthMouseRaf = requestAnimationFrame(growthUpdateMouse);
    }

    // disable on touch devices
    const growthIsCoarse = window.matchMedia('(pointer: coarse)').matches;
    if (!growthIsCoarse) {
        window.addEventListener('mousemove', growthOnMove, {passive: true});
    }
})();


// scrollbtn

let scrlBtn = [...document.querySelectorAll('.scroll-to')];

function controlScrollBtn() {
    scrlBtn.forEach((btn) => {
        let lnk = btn.dataset.to;

        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            $([document.documentElement, document.body]).animate({
                scrollTop: $(`.${lnk}`).offset().top - hh
            }, 600);

        })
    })
}

controlScrollBtn();

document.addEventListener('DOMContentLoaded', () => {
    const growthFooterLinks = document.querySelectorAll('.footer-links ul a');
    if (!growthFooterLinks.length) return;

    const growthIsLmStudio = window.location.hostname.includes('lm-studio');

    const growthHomePath = growthIsLmStudio ? '/forabilis/' : '/';

    const growthNormalizePath = (p) => (p || '/').replace(/\/+$/, '') + '/';

    const growthIsHomeNow = () => {
        return growthNormalizePath(window.location.pathname) === growthNormalizePath(growthHomePath);
    };

    const growthScrollToHash = (hash) => {
        const growthHh = (typeof hh !== 'undefined' && hh !== null) ? hh : 0;

        const $target = $(`#${hash}`);
        if (!$target.length) return;

        $([document.documentElement, document.body]).animate({
            scrollTop: $target.offset().top - growthHh
        }, 600);
    };

    growthFooterLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (!href || !href.includes('#')) return;

            const hash = href.split('#')[1];
            if (!hash) return;

            e.preventDefault();

            if (!growthIsHomeNow()) {
                window.location.href = `${growthHomePath}#${hash}`;
                return;
            }
            growthScrollToHash(hash);
        });
    });

    if (window.location.hash && growthIsHomeNow()) {
        const hash = window.location.hash.replace('#', '');
        setTimeout(() => growthScrollToHash(hash), 200);
    }
});

let copyBtn = document.querySelector('.share-btn--copy');
let copyTimer = null;

if (copyBtn) {
    copyBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();

        navigator.clipboard.writeText(window.location.href);

        const popup = document.querySelector('.popcopy');
        if (!popup) return;

        popup.classList.add('show');

        if (copyTimer) {
            clearTimeout(copyTimer);
        }

        copyTimer = setTimeout(() => {
            popup.classList.remove('show');
            copyTimer = null;
        }, 2500);
    });
}

