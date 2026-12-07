(function ($) {
    $(document).ready(function () {


                /* -------------------------------------------------------------------------
            Locations range slider
            * ------------------------------------------------------------------------- */
            var rangeSlider = document.querySelector(".location-range-slider");
            var wpslSearchRadius = getParameterByName('wpsl-radius', window.location.href) ? getParameterByName('wpsl-radius', window.location.href) : 50;
            if($(".wpsl-selected-item").length) {
                $(".wpsl-selected-item").attr('data-value', wpslSearchRadius);
            }
            
            if($('.location-range-slider').length) {
                noUiSlider.create(rangeSlider, {
                    start: [wpslSearchRadius],
                    connect: [true, false],
                    step: 5,
                    format: {
                        to: (v) => parseFloat(v).toFixed(0),
                        from: (v) => parseFloat(v).toFixed(0)
                    },
                    range: {
                        min: [5],
                        max: [100]
                    }
                });

                /* begin Value  */
                var rangeSliderValueElement = document.querySelector(".miles-value");
                var rangeSliderValueInput = document.querySelector(".wpsl-radius-dropdown");

                rangeSlider.noUiSlider.on("update", function(values, handle) {
                    rangeSliderValueElement.innerHTML = values[handle];
                    rangeSliderValueInput.value = values[handle];
                    $(".wpsl-selected-item").attr('data-value', values[handle]);
                });
                /* end Value  */

                /* begin Tab */
                var handle = rangeSlider.querySelector(".noUi-handle");

                handle.setAttribute("tabindex", 0);

                handle.addEventListener("click", function() {
                this.focus();
                });

                handle.addEventListener("keydown", function(event) {
                var value = Number(rangeSlider.noUiSlider.get());

                switch (event.which) {
                    case 37:
                    rangeSlider.noUiSlider.set(value - 1);
                    break;
                    case 39:
                    rangeSlider.noUiSlider.set(value + 1);
                    break;
                }
                });
            
        }
            /* end  Tab */



            $(document).on("click", '.location-range-btn', function (e) {
                e.preventDefault();
                $('#wpsl-search-btn').trigger( "click" );
            });


            // closest location trigger
            $(document).on("click", '.section-closest_location .expand-location-details', function (e) {
                e.preventDefault();
                $(this).toggleClass('is-active');
                $('.section-closest_location .middle-closest-location').slideToggle();
            });

            // location hours show
            $(document).on("click", ".location-hours.toggle-hours", function() {
                $(this).parent().find(".location-hours-week").slideToggle();
                $(this).toggleClass('open');
            });

/* -------------------------------------------------------------------------
   end Locations Range Slider
 * ------------------------------------------------------------------------- */

        if ($('.products-slider .product-column').length) {
            $(".products-slider").slick("unslick");
            $('.products-slider').slick({
                dots: false,
                infinite: true,
                speed: 300,
                slidesToShow: 4,
                slidesToScroll: 1,
                nextArrow: '<a href="javascript:void(0);" role="button" class="arrows next"><svg width="8" height="14" viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7.30306 7.307L1.63306 12.626C1.14706 13.031 0.877059 12.653 0.877059 12.437V9.143C0.877059 8.792 1.06606 8.36 1.41706 8.009L2.82106 6.686L1.41706 5.498C1.06606 5.228 0.877059 4.796 0.877059 4.337V1.07C0.877059 0.826999 1.17406 0.475999 1.63306 0.881L7.30306 6.2C7.70806 6.578 7.70806 6.902 7.30306 7.307Z" fill="#eec351"></path></svg><span class="screen-reader-text">Next Slide</span></a>',
                prevArrow: '<a href="javascript:void(0);" role="button" class="arrows prev"><svg width="8" height="14" viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7.30306 7.307L1.63306 12.626C1.14706 13.031 0.877059 12.653 0.877059 12.437V9.143C0.877059 8.792 1.06606 8.36 1.41706 8.009L2.82106 6.686L1.41706 5.498C1.06606 5.228 0.877059 4.796 0.877059 4.337V1.07C0.877059 0.826999 1.17406 0.475999 1.63306 0.881L7.30306 6.2C7.70806 6.578 7.70806 6.902 7.30306 7.307Z" fill="#eec351"></path></svg><span class="screen-reader-text">Previous Slide</span></a>',
                responsive: [
                {
                    breakpoint: 1200,
                    settings: {
                    slidesToShow: 3,
                    }
                },
                {
                    breakpoint: 992,
                    settings: {
                    slidesToShow: 2,
                    }
                },
                {
                    breakpoint: 580,
                    settings: {
                    slidesToShow: 1,
                    }
                }
                ]
            });

           
        }

        if ($('.enable-boxes-slider').length) {
            $('.enable-boxes-slider').slick('unslick');
            $('.enable-boxes-slider').slick({
                infinite: true,
                speed: 300,
                slidesToShow: 3,
                centerMode: true,
                nextArrow: '<a href="javascript:void(0);" role="button" class="arrows next"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M11.4004 6.07334L7.20039 11.4733L7.20039 8.47934L0.600392 8.47334L0.600392 3.67334L7.20039 3.67334L7.20039 0.67334L11.4004 6.07334Z" fill="white"/></svg><span class="screen-reader-text">Next Slide</span></a>',
                prevArrow: '<a href="javascript:void(0);" role="button" class="arrows prev"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M11.4004 6.07334L7.20039 11.4733L7.20039 8.47934L0.600392 8.47334L0.600392 3.67334L7.20039 3.67334L7.20039 0.67334L11.4004 6.07334Z" fill="white"/></svg><span class="screen-reader-text">Previous Slide</span></a>',
                autoplay: true,
                autoplaySpeed: 5000,
                responsive: [
                    {
                        breakpoint: 768,
                        settings: {
                            slidesToShow: 1,
                            centerMode: false,
                        }
                    }
                ]
            });
        }
        


        $(".section-slider_boxes .box-item").on('click', function(){
            $(this).find('a.bt').get(0).click();
        });

        if ($('.section-gallery .gallery-item').length) { 
            $('.gallery-wrapper').slick({
                infinite: true,
                speed: 300,
                slidesToShow: 4,
                slidesToScroll: 1,
                nextArrow: '<a href="javascript:void(0);" role="button" class="arrows next"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M11.4004 6.07334L7.20039 11.4733L7.20039 8.47934L0.600392 8.47334L0.600392 3.67334L7.20039 3.67334L7.20039 0.67334L11.4004 6.07334Z" fill="white"/></svg><span class="screen-reader-text">Next Slide</span></a>',
                prevArrow: '<a href="javascript:void(0);" role="button" class="arrows prev"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M11.4004 6.07334L7.20039 11.4733L7.20039 8.47934L0.600392 8.47334L0.600392 3.67334L7.20039 3.67334L7.20039 0.67334L11.4004 6.07334Z" fill="white"/></svg><span class="screen-reader-text">Previous Slide</span></a>',
                autoplay: true,
                autoplaySpeed: 5000,
                responsive: [
                    {
                        breakpoint: 990,
                        settings: {
                        slidesToShow: 3,
                        }
                    },
                    {
                        breakpoint: 768,
                        settings: {
                        slidesToShow: 2,
                        }
                    },
                    {
                        breakpoint: 480,
                        settings: {
                        slidesToShow: 1,
                        }
                    }
                    ]
            });
        }

        if ($('.section-menu_favourites  .menu-categories-wrapper li').length > 1) { 
            $('.section-menu_favourites  .menu-categories-wrapper').slick({
                dots: false ,
                infinite: true,
                // infinite: false,
                speed: 300,
                slidesToShow: 1,
                variableWidth: true,
                swipeToSlide: true, 
                touchThreshold: 100,
                nextArrow: '<a href="javascript:void(0);" role="button" class="arrows next"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M11.4004 6.07334L7.20039 11.4733L7.20039 8.47934L0.600392 8.47334L0.600392 3.67334L7.20039 3.67334L7.20039 0.67334L11.4004 6.07334Z" fill="white"/></svg><span class="screen-reader-text">Next Slide</span></a>',
                prevArrow: '<a href="javascript:void(0);" role="button" class="arrows prev"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M11.4004 6.07334L7.20039 11.4733L7.20039 8.47934L0.600392 8.47334L0.600392 3.67334L7.20039 3.67334L7.20039 0.67334L11.4004 6.07334Z" fill="white"/></svg><span class="screen-reader-text">Previous Slide</span></a>',
            });

            $('.section-menu_favourites  .menu-categories-wrapper').on('beforeChange', (e, s, cs, ns) => {
                var active_cat = jQuery('.section-menu_favourites .menu-categories-wrapper .slick-slide.active').children('.category-item').attr('data-slug');
                jQuery('.section-menu_favourites .menu-categories-wrapper .category-item[data-slug="'+active_cat+'"]').parent('.slick-slide').addClass('active');
                const sc = s.$slides.length,
                    cls = 'slick-current slick-active' + (s.options.centerMode ? ' slick-center' : ''),
                    selector = ns === 0
                        ? `[data-slick-index="0"], [data-slick-index="${sc}"]`
                        : (ns === sc - 1 ? `[data-slick-index="-1"], [data-slick-index="${sc - 1}"]` : false);
                if (!selector) return;
                setTimeout(() => {
                    $('.slick-slide', s.$slider).removeClass(cls);
                    $(selector, s.$slider).addClass(cls);
                }, 10);
            });
        }

        // $('.product-item .product-content h3').matchHeight();

        

    });
    $(document).on("click", ".accordion-items .accordion-title", function (e) {
        e.preventDefault();
        if ($('.accordion-items .accordion-title').length > 1) {
            $(this).parent('.accordion-item').siblings().removeClass('open').attr('aria-expanded', false);
            $(this).parent('.accordion-item').siblings().children('.accordion-container').slideUp().attr('aria-hidden', true);
        }
        $(this).parent('.accordion-item').toggleClass('open');
        $(this).next('.accordion-container').slideToggle();
        if ($(this).parent('.accordion-item').hasClass('open')) {
            $(this).attr('aria-expanded', true);
            $(this).next('.accordion-container').attr('aria-hidden', false);
        } else {
            $(this).attr('aria-expanded', false);
            $(this).next('.accordion-container').attr('aria-hidden', true);
        }
    });

    // Toggle angle up-down icon on show hide of collapse element
    $(".accordion .collapse").on('show.bs.collapse', function () {
        $(this).prev(".accordion-header").addClass("active").parent().addClass("active");
    }).on('hide.bs.collapse', function () {
        $(this).prev(".accordion-header").removeClass("active").parent().removeClass("active");
    });

    function initMobileSlider() {
        if ($(window).width() < 768) {
            $(".mobile-slider").not('.slick-initialized').slick({
                infinite: true,
                slidesToShow: 3,
                dots: true,
                arrows: false,
                speed: 1000,
                autoplay: true,
                autoplaySpeed: 8000,
                slidesToScroll: 1,
                adaptiveHeight: true,
                responsive: [
                    {
                        breakpoint: 720,
                        settings: {
                            slidesToShow: 1,
                            slidesToScroll: 1
                        }
                    }
                ]
            });
        } else {
            if ($(".mobile-slider").hasClass("slick-initialized")) {
                $(".mobile-slider").slick("unslick");
            }
        }
    }

    $( document ).ready(function() {
        // if ($(window).width() < 768) {
        //     $("#wpsl-gmap").remove();
        // }

        initMobileSlider();
    });

    $(window).resize(function () {
        // if ($(window).width() < 768) {
        //     $("#wpsl-gmap").remove();
        // }

        initMobileSlider();
    });


    $(window).scroll(function ($) {
    });   
    
   
    $(document).on("click", function () {
        $(".working-hour-info").hide();
        $(".delivery-hour-info").hide();
    });

    var i = 0;
    $(".working-hour").each(function() {
        // Set a unique id for each .working-hour-info element
        var workingHourInfoId = "working-hour-info" + i;
        $(this).find('.working-hour-info').attr('id', workingHourInfoId);

        $(this).click(function(event){
            event.stopPropagation();
            //alert($(this).find('.working-hour-info').attr('id'));
            // Use the unique id to toggle visibility
            $("#" + workingHourInfoId).slideToggle();
            $("#delivery-hour-info").hide();
        });

        i++;
    });
    

    var i = 0;
    $(".delivery-hour").each(function() {
        // Set a unique id for each .delivery-hour-info element
        var deliveryHourInfoId = "delivery-hour-info" + i;
        $(this).find('.delivery-hour-info').attr('id', deliveryHourInfoId);

        $(this).click(function(event){
            event.stopPropagation();
            //alert($(this).find('.delivery-hour-info').attr('id'));
            // Use the unique id to toggle visibility
            $("#" + deliveryHourInfoId).slideToggle();
            $("#delivery-hour-info").hide();
        });

        i++;
    });

})(jQuery);