(function ($) {
  $(document).ready(function () {
    msieversion();

    var screenWidth = window.outerWidth;
    var windowWidth = $(window).width();
    var scrollWidth = screenWidth - windowWidth;

    var mode_loader = readCookie("loaderActive");
    if (!mode_loader) {
      $("#loader-wrapper").show();
      $("#page").css("opacity", 1);
      setTimeout(function () {
        $("#loader-wrapper").addClass("hide-animation");
        createCookie("loaderActive", 1, 1);
      }, 3500);
      setTimeout(function () {
        $("#loader-wrapper").fadeOut(400, function () {
          $(this).remove();
        });
      }, 5000);
    } else {
      $("#page").css("opacity", 1);
      $("#loader-wrapper").remove();
    }

    // if ($("#hero-video").length) {
    if ($(".hero-video").length) {
      $(document).on("click", ".pause-video", function () {
        // Pause the video
        // $('#hero-video').get(0).pause();
        $(".hero-video").each(function (i, element) {
          $(element).get(0).pause();
        });
        $(this).attr("aria-label", "Play Video");
        $(this).attr("class", "video-trigger play-video");
        $(this).children(".fa-pause").hide();
        $(this).children(".fa-play").show();
      });
      $(document).on("click", ".play-video", function () {
        // Play the video
        // $('#hero-video').get(0).play();
        $(".hero-video").each(function (i, element) {
          $(element).get(0).play();
        });
        $(this).attr("aria-label", "Pause Video");
        $(this).attr("class", "video-trigger pause-video");
        $(this).children(".fa-play").hide();
        $(this).children(".fa-pause").show();
      });
    }

    // init wow.js
    var wow = new WOW();
    wow.init();

    if ($(".anchor-navigation").length > 0) {
      if ($(".anchor").length > 0) {
        $(".anchor").each(function (i, el) {
          var thisID = $(this).attr("id");
          if ($(this).text() != "") {
            $(".anchor-navigate").append(
              '<a href="#' + thisID + '">' + $(this).text() + "</a>",
            );
          }
        });

        $(document).on("click", ".anchor-navigate a", function () {
          var target = $(this).attr("href");
          if ($(target).length) {
            $("body, html").animate(
              {
                scrollTop: $(target).offset().top - 45,
              },
              1500,
            );
          }
          return false;
        });
      }
    }

    $(document).on("click", ".scroll-to-vegan", function () {
      var target = $(this)
        .closest(".section-menu-wrapper")
        .find(".product-item-vegan:first");
      if ($(target).length) {
        $("body, html").animate(
          {
            scrollTop: $(target).offset().top - 45,
          },
          1500,
        );
      }
    });

    $(document).on("click", ".scroll-to-vegeterian", function () {
      var target = $(this)
        .closest(".section-menu-wrapper")
        .find(".product-item-vegeterian:first");
      console.log($(this));
      console.log(target);
      if ($(target).length) {
        $("body, html").animate(
          {
            scrollTop: $(target).offset().top - 45,
          },
          1500,
        );
      }
    });

    //scroll to section based on location hash
    if (location.hash) {
      setTimeout(function () {
        hashTag = location.hash;
        forcePageAction(hashTag);
      }, 300);
    }

    if ($(".tooltip-icon").length > 0) {
      $(document).on("click", ".tooltip-icon", function () {
        $(this).attr("aria-expanded", true);
        $(this).parent(".tooltip-wrapper").addClass("active");
        $(this).next(".tooltip_text p:first").focus();
      });
    }

    $(document).mouseup(function (e) {
      // var search_container = $(".side-menu-wrapper");
      var side_menu = $("#side-menu");
      // if (!search_container.is(e.target) && search_container.has(e.target).length === 0) {
      //     $('body').removeClass('side-menu-is-open');
      //     $('.side-menu-trigger').attr('aria-expanded', false);
      // }
      if (side_menu.is(e.target)) {
        $("body").removeClass("side-menu-is-open");
        $(".side-menu-trigger").attr("aria-expanded", false);
        $(".close-side-menu").attr("aria-expanded", false);
      }

      var tooltip_container = $(".tooltip-wrapper");
      if (
        !tooltip_container.is(e.target) &&
        tooltip_container.has(e.target).length === 0
      ) {
        if ($(".tooltip-wrapper").hasClass("active") == true) {
          $(".tooltip-icon").attr("aria-expanded", false);
        }
        $(".tooltip-wrapper").removeClass("active");
      }
    });

    $(document).keyup(function (e) {
      if (e.key === "Escape") {
        // escape key maps to keycode `27`
        $("body").removeClass("side-menu-is-open");
        $(".side-menu-trigger").attr("aria-expanded", false);
        $(".close-side-menu").attr("aria-expanded", false);
        if ($("body").hasClass("side-menu-is-open") == true) {
          $(".side-menu-trigger").focus();
        }
        $(".tooltip-wrapper").removeClass("active");
      }
    });

    if ($(".init-hero-slide .hero-wrapper-slide").length > 1) {
      $(".init-hero-slide").slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        infinte: false,
        arrows: false,
        dots: true,
        fade: true,
      });
    }

    if ($(".init-hero_v2_slider .hero-slide").length > 1) {
      $(".init-hero_v2_slider").slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        infinte: false,
        arrows: false,
        dots: true,
        fade: true,
      });
    }

    if ($(".flavors-slider .item").length) {
      $(".flavors-slider").slick({
        dots: false,
        infinite: true,
        speed: 300,
        slidesToShow: 5,
        slidesToScroll: 1,
        nextArrow:
          '<a href="javascript:void(0);" role="button" class="arrows next"><svg width="52" height="24" viewBox="0 0 52 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2 10.5C1.17157 10.5 0.5 11.1716 0.5 12C0.5 12.8284 1.17157 13.5 2 13.5L2 10.5ZM51.0607 13.0607C51.6464 12.4749 51.6464 11.5251 51.0607 10.9393L41.5147 1.39341C40.9289 0.807618 39.9792 0.807618 39.3934 1.3934C38.8076 1.97919 38.8076 2.92894 39.3934 3.51473L47.8787 12L39.3934 20.4853C38.8076 21.0711 38.8076 22.0208 39.3934 22.6066C39.9792 23.1924 40.9289 23.1924 41.5147 22.6066L51.0607 13.0607ZM2 13.5L50 13.5L50 10.5L2 10.5L2 13.5Z" fill="#27292F"></path></svg><span class="screen-reader-text">Next Slide</span></a>',
        prevArrow:
          '<a href="javascript:void(0);" role="button" class="arrows prev"><svg width="52" height="24" viewBox="0 0 52 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M50 13.5C50.8284 13.5 51.5 12.8284 51.5 12C51.5 11.1716 50.8284 10.5 50 10.5L50 13.5ZM0.939339 10.9393C0.353554 11.5251 0.353554 12.4749 0.939339 13.0607L10.4853 22.6066C11.0711 23.1924 12.0208 23.1924 12.6066 22.6066C13.1924 22.0208 13.1924 21.0711 12.6066 20.4853L4.12132 12L12.6066 3.51472C13.1924 2.92893 13.1924 1.97918 12.6066 1.3934C12.0208 0.807608 11.0711 0.807608 10.4853 1.39339L0.939339 10.9393ZM50 10.5L2 10.5L2 13.5L50 13.5L50 10.5Z" fill="#27292F"></path></svg><span class="screen-reader-text">Previous Slide</span></a>',
        responsive: [
          {
            breakpoint: 1200,
            settings: {
              slidesToShow: 3,
            },
          },
          {
            breakpoint: 580,
            settings: {
              slidesToShow: 1,
              centerMode: true,
            },
          },
        ],
      });

      // product slider filters
      var flavor_filters = [];
      i = 0;
      $(".section-flavors_slider .category-item").each(function () {
        if (
          jQuery.inArray($(this).data("slug"), flavor_filters) === -1 &&
          $(this).data("slug") != "undefined"
        ) {
          flavor_filters[i++] = $(this).data("slug");
        }
      });
      function openCloseMobileDropdown() {
        $(".section-flavors_slider .menu-categories-flavors").slideToggle();
        var aria_expanded_state = $(this)
          .find(".arrow-icon")
          .attr("aria-expanded");
        if (aria_expanded_state == "true") {
          aria_expanded_state = false;
        } else {
          aria_expanded_state = true;
        }
        $(this).find(".arrow-icon").attr("aria-expanded", aria_expanded_state);
      }
      $(".section-flavors_slider .mobile-trigger").on("click", function () {
        // $('.section-flavors_slider .menu-categories-flavors').slideToggle();
        // var aria_expanded_state = $(this).find('.arrow-icon').attr('aria-expanded');
        // if(aria_expanded_state == 'true') {
        //     aria_expanded_state = false;
        // } else {
        //     aria_expanded_state = true;
        // }
        // $(this).find('.arrow-icon').attr('aria-expanded', aria_expanded_state);
        openCloseMobileDropdown();
      });

      $(
        ".section-flavors_slider .menu-categories-flavors .category-item:not(.nav-link)",
      ).on("click", function () {
        var filter = $(this).data("slug");
        $(".flavors-slider").slick("slickUnfilter");
        $(".section-flavors_slider .menu-categories-flavors .category-item")
          .parent("li")
          .removeClass("active");
        $(
          ".section-flavors_slider .menu-categories-flavors .category-item",
        ).attr("aria-pressed", false);
        $(this).parent("li").addClass("active");
        $(this).attr("aria-pressed", true);
        if ($(".mobile-current-category").is(":visible")) {
          var currentCategoryHtml = $(this).html();
          $(".mobile-current-category .category-item").html(
            currentCategoryHtml,
          );
        }
        if (flavor_filters.includes(filter)) {
          if (filter !== "all") {
            $(".flavors-slider").slick("slickFilter", "." + filter);
            var indx = 0;
            $.each(
              $(".flavors-slider .item").not(".slick-cloned"),
              function (t, v) {
                $(v).attr("data-slick-index", indx);
                indx++;
              },
            );
            $(".flavors-slider").attr("data-count", indx);
          } else {
            $(".flavors-slider").slick("unslick");

            $(".flavors-slider").slick({
              dots: false,
              infinite: true,
              speed: 300,
              slidesToShow: 5,
              slidesToScroll: 1,
              nextArrow:
                '<a href="javascript:void(0);" role="button" class="arrows next"><svg width="52" height="24" viewBox="0 0 52 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2 10.5C1.17157 10.5 0.5 11.1716 0.5 12C0.5 12.8284 1.17157 13.5 2 13.5L2 10.5ZM51.0607 13.0607C51.6464 12.4749 51.6464 11.5251 51.0607 10.9393L41.5147 1.39341C40.9289 0.807618 39.9792 0.807618 39.3934 1.3934C38.8076 1.97919 38.8076 2.92894 39.3934 3.51473L47.8787 12L39.3934 20.4853C38.8076 21.0711 38.8076 22.0208 39.3934 22.6066C39.9792 23.1924 40.9289 23.1924 41.5147 22.6066L51.0607 13.0607ZM2 13.5L50 13.5L50 10.5L2 10.5L2 13.5Z" fill="#27292F"></path></svg><span class="screen-reader-text">Next Slide</span></a>',
              prevArrow:
                '<a href="javascript:void(0);" role="button" class="arrows prev"><svg width="52" height="24" viewBox="0 0 52 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M50 13.5C50.8284 13.5 51.5 12.8284 51.5 12C51.5 11.1716 50.8284 10.5 50 10.5L50 13.5ZM0.939339 10.9393C0.353554 11.5251 0.353554 12.4749 0.939339 13.0607L10.4853 22.6066C11.0711 23.1924 12.0208 23.1924 12.6066 22.6066C13.1924 22.0208 13.1924 21.0711 12.6066 20.4853L4.12132 12L12.6066 3.51472C13.1924 2.92893 13.1924 1.97918 12.6066 1.3934C12.0208 0.807608 11.0711 0.807608 10.4853 1.39339L0.939339 10.9393ZM50 10.5L2 10.5L2 13.5L50 13.5L50 10.5Z" fill="#27292F"></path></svg><span class="screen-reader-text">Previous Slide</span></a>',
              responsive: [
                {
                  breakpoint: 1200,
                  settings: {
                    slidesToShow: 3,
                  },
                },
                {
                  breakpoint: 580,
                  settings: {
                    slidesToShow: 1,
                    centerMode: true,
                  },
                },
              ],
            });
          }
        }
        if ($(window).width() < 768) {
          openCloseMobileDropdown();
        }
        setTimeout(function () {
          slick_slider_height();
        }, 250);
      });
    }

    if ($(".products-slider .product-column").length) {
      $(".products-slider").slick({
        dots: true,
        infinite: true,
        speed: 300,
        slidesToShow: 3,
        slidesToScroll: 1,
        nextArrow:
          '<a href="javascript:void(0);" role="button" class="arrows next"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M18 9.00049L11 18.0005L11 13.0105L-5.68248e-07 13.0005L-2.18557e-07 5.00049L11 5.00049L11 0.000487975L18 9.00049Z" fill="#FFF797"/></svg><span class="screen-reader-text">Next Slide</span></a>',
        prevArrow:
          '<a href="javascript:void(0);" role="button" class="arrows prev"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M18 9.00049L11 18.0005L11 13.0105L-5.68248e-07 13.0005L-2.18557e-07 5.00049L11 5.00049L11 0.000487975L18 9.00049Z" fill="#FFF797"/></svg><span class="screen-reader-text">Previous Slide</span></a>',
        responsive: [
          {
            breakpoint: 990,
            settings: {
              slidesToShow: 2,
            },
          },
          {
            breakpoint: 580,
            settings: {
              slidesToShow: 1,
            },
          },
        ],
      });

      //product slider filters
      var filters = [];
      i = 0;
      $(".section-menu_favourites .category-item").each(function () {
        if (
          jQuery.inArray($(this).data("slug"), filters) === -1 &&
          $(this).data("slug") != "undefined"
        ) {
          filters[i++] = $(this).data("slug");
        }
      });
      function openCloseMobileDropdown() {
        $(".section-menu_favourites .menu-categories").slideToggle();
        var aria_expanded_state = $(this)
          .find(".arrow-icon")
          .attr("aria-expanded");
        if (aria_expanded_state == "true") {
          aria_expanded_state = false;
        } else {
          aria_expanded_state = true;
        }
        $(this).find(".arrow-icon").attr("aria-expanded", aria_expanded_state);
      }
      $(
        ".section-menu_favourites .menu-categories .category-item:not(.nav-link)",
      ).on("click", function () {
        var filter = $(this).data("slug");
        $(".products-slider").slick("slickUnfilter");
        $(".section-menu_favourites .menu-categories .category-item")
          .parent("li")
          .removeClass("active");
        $(".section-menu_favourites .menu-categories .category-item").attr(
          "aria-pressed",
          false,
        );
        $(this).parent("li").addClass("active");
        $(this).attr("aria-pressed", true);
        if ($(".mobile-current-category").is(":visible")) {
          var currentCategoryHtml = $(this).html();
          $(".mobile-current-category .category-item").html(
            currentCategoryHtml,
          );
        }
        for (var i = 0; i < filters.length; i++) {
          if (filter == filters[i]) {
            $(".products-slider").slick("slickFilter", "." + filters[i]);
          }
        }
        if ($(window).width() < 768) {
          openCloseMobileDropdown();
        }

        setTimeout(function () {
          slick_slider_height();
        }, 250);
      });
      $(".section-menu_favourites .mobile-trigger").on("click", function () {
        // $('.section-menu_favourites .menu-categories').slideToggle();
        // var aria_expanded_state = $(this).find('.arrow-icon').attr('aria-expanded');
        // if(aria_expanded_state == 'true') {
        //     aria_expanded_state = false;
        // } else {
        //     aria_expanded_state = true;
        // }
        // $(this).find('.arrow-icon').attr('aria-expanded', aria_expanded_state);
        openCloseMobileDropdown();
      });
    }

    if ($(".enable-boxes-slider .box-item").length) {
      $(".enable-boxes-slider").slick({
        infinite: true,
        speed: 300,
        slidesToShow: 1,
        centerMode: true,
        variableWidth: true,
        prevArrow: $(".boxes-arrow.prev"),
        nextArrow: $(".boxes-arrow.next"),
        autoplay: true,
        autoplaySpeed: 5000,
      });

      var words = document.getElementsByClassName("word");
      var wordArray = [];
      var currentWord =
        $("body").hasClass("site-id-6") || $("body").hasClass("site-id-3")
          ? 3
          : 2;

      words[currentWord].style.opacity = 1;
      for (var i = 0; i < words.length; i++) {
        splitLetters(words[i]);
      }

      function changeWord(dir, state) {
        var cw = wordArray[currentWord];

        nextWordPositon = dir == "next" ? currentWord + 1 : currentWord - 1;

        if (nextWordPositon < 0) {
          nextWordPositon = words.length - 1;
        } else if (nextWordPositon >= words.length) {
          nextWordPositon = 0;
        }

        var nw = wordArray[nextWordPositon];
        for (var i = 0; i < cw.length; i++) {
          animateLetterOut(cw, i);
        }

        for (var i = 0; i < nw.length; i++) {
          nw[i].className = "letter behind";
          nw[0].parentElement.style.opacity = 1;
          animateLetterIn(nw, i);
        }

        currentWord = nextWordPositon;
      }

      function animateLetterOut(cw, i) {
        setTimeout(function () {
          cw[i].className = "letter out";
        }, i * 80);
      }

      function animateLetterIn(nw, i) {
        setTimeout(
          function () {
            nw[i].className = "letter in";
          },
          340 + i * 80,
        );
      }

      function splitLetters(word) {
        var content = word.innerHTML;
        word.innerHTML = "";
        var letters = [];
        for (var i = 0; i < content.length; i++) {
          var letter = document.createElement("span");
          letter.className = "letter";
          letter.innerHTML = content.charAt(i);
          word.appendChild(letter);
          letters.push(letter);
        }

        wordArray.push(letters);
      }

      changeWord("next");

      function disableSlide() {
        $(".boxes-slider").addClass("disabled");
        setTimeout(function () {
          $(".boxes-slider").removeClass("disabled");
        }, 1200);
      }

      $(window).on("resize orientationchange", function () {
        $(".boxes-slider").slick("slickNext");
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function () {
          $(".boxes-slider").slick("slickNext");
        }, 250);
      });

      // On before slide change
      $(".boxes-slider").on(
        "beforeChange",
        function (event, slick, currentSlide, nextSlide) {
          disableSlide();
          if (currentSlide !== nextSlide) {
            var decl = currentSlide - nextSlide;
            if (decl == 1 || decl == (slick.slideCount - 1) * -1) {
              changeWord("prev", true);
            } else {
              changeWord("next", true);
            }
          }
        },
      );
    }

    //Open side menu
    $(document).on("click", ".side-menu-trigger", function (e) {
      e.preventDefault();
      var aria_expanded_state =
        $("body").hasClass("side-menu-is-open") === true ? "false" : "true";
      $(this).attr("aria-expanded", aria_expanded_state);
      $("body").toggleClass("side-menu-is-open");
    });

    //close side menu
    $(document).on("click", ".close-side-menu", function (e) {
      e.preventDefault();
      $(this).attr("aria-expanded", false);
      $("body").removeClass("side-menu-is-open");
    });

    Fancybox.bind('[data-fancybox="gallery"]', {
      // Hook into the 'ready' event after an image is loaded
      on: {
        done: (fancybox, slide) => {
          // Get the thumbnail image alt text
          const altText =
            slide.$thumb?.alt || "Image description not available";

          // Set the alt attribute dynamically for the main image in the lightbox
          const $image = slide.$image;

          if ($image) {
            $image.setAttribute("alt", altText);
          }
        },
      },
    });

    /*
     * General anchor action
     */
    jQuery("a[href]:not([data-toggle=tab])").on("click", function (e) {
      // hashtags action
      if (jQuery(this).attr("href").indexOf("#") >= 0) {
        forcePageAction(jQuery(this).attr("href"));
      }
      // change page fade out
      else if (jQuery(this).hasAttr("data-fancybox")) {
        //do nothing
      }
      // change page fade out
      else if (
        validURL($(this).attr("href")) &&
        jQuery(this).attr("href").length > 0 &&
        jQuery(this).attr("href").indexOf("#") < 0 &&
        jQuery(this).attr("target") != "_blank" &&
        jQuery(this).attr("data-ajax-option") == undefined &&
        (jQuery(this).attr("onclick") == "" ||
          jQuery(this).attr("onclick") == undefined)
      ) {
        $("#page").css("opacity", 0);
      }
    });

    // Open external links in new tab. Photo and menu images stay on this page
    // (Fancybox lightbox) instead of leaving for the media host.
    $(document).on("click", "a", function (e) {
      var $link = $(this);
      var href = $link.attr("href") || "";

      if (
        document.body.classList.contains("brand-location-page") ||
        $link.is("[data-fancybox], .brand-related-card__link") ||
        $link.closest(".photos-grid, .brand-related").length ||
        /\.(jpe?g|png|gif|webp|avif|bmp|svg)(\?|#|$)/i.test(href)
      ) {
        return;
      }

      if (validURL(href)) {
        var domain_regex = new RegExp("/" + window.location.host + "/");

        if (!domain_regex.test(this.href)) {
          e.preventDefault();
          e.stopPropagation();
          window.open(this.href, "_blank");
        }
      }
    });

    activeMenuSection();

    if ($(".section-image_content video ").get(0)) {
      $(".section-image_content video").get(0).play();
    }

    // Toggle angle up-down icon on show hide of collapse element
    $(".accordion .collapse")
      .on("show.bs.collapse", function () {
        $(this)
          .prev(".accordion-header")
          .addClass("active")
          .parent()
          .addClass("active");
      })
      .on("hide.bs.collapse", function () {
        $(this)
          .prev(".accordion-header")
          .removeClass("active")
          .parent()
          .removeClass("active");
      });

    $(document).on("click", ".accordion-items .accordion-title", function (e) {
      e.preventDefault();
      if ($(".accordion-items .accordion-title").length > 1) {
        $(this)
          .parent(".accordion-item")
          .siblings()
          .removeClass("open")
          .attr("aria-expanded", false);
        $(this)
          .parent(".accordion-item")
          .siblings()
          .children(".accordion-container")
          .slideUp()
          .attr("aria-hidden", true);
      }
      $(this).parent(".accordion-item").toggleClass("open");
      $(this).next(".accordion-container").slideToggle();
      if ($(this).parent(".accordion-item").hasClass("open")) {
        $(this).attr("aria-expanded", true);
        $(this).next(".accordion-container").attr("aria-hidden", false);
      } else {
        $(this).attr("aria-expanded", false);
        $(this).next(".accordion-container").attr("aria-hidden", true);
      }
    });

    (function initRewardsPunchhModal() {
      var $modal = $("#rewards-punchh-modal");
      if (!$modal.length) {
        return;
      }

      var punchhUrl =
        "https://iframe.us-west.punchh.com/whitelabel/fatburger/#/";
      var $bodyWrap = $modal.find(".rewards-punchh-body");
      var $frame = $();
      var lastContentHeight = 0;
      var minFrameHeight = 1800;
      var lastFocus = null;

      $modal.appendTo("body");

      function ensureFrame() {
        if ($frame.length) {
          return;
        }
        $frame = $("<iframe>", {
          id: "rewards-punchh-iframe",
          title: "Fatburger Rewards Sign Up",
          allow: "clipboard-write; geolocation",
          src: punchhUrl,
        });
        $bodyWrap.append($frame);
      }

      function setFrameHeight(contentHeight) {
        var raw = parseInt(contentHeight, 10) || 0;
        if (raw > lastContentHeight) {
          lastContentHeight = raw;
        }
        var height = Math.max(
          minFrameHeight,
          Math.ceil(lastContentHeight * 1.2),
        );
        $frame.css("height", height + "px");
      }

      function openModal() {
        lastFocus = document.activeElement;
        ensureFrame();
        $modal.removeAttr("hidden").addClass("is-open");
        $("body").addClass("rewards-punchh-open");
        setFrameHeight(lastContentHeight);
        $modal.find(".rewards-punchh-close").trigger("focus");
      }

      function closeModal() {
        $modal.removeClass("is-open").attr("hidden", true);
        $("body").removeClass("rewards-punchh-open");
        if (lastFocus && typeof lastFocus.focus === "function") {
          lastFocus.focus();
        }
      }

      $(document).on(
        "click",
        '[data-rewards-punchh], a[href="#signup"]',
        function (e) {
          e.preventDefault();
          e.stopPropagation();
          openModal();
        },
      );

      $(document).on("click", "[data-rewards-punchh-close]", function (e) {
        e.preventDefault();
        closeModal();
      });

      $(document).on("keydown", function (e) {
        if (
          (e.key === "Escape" || e.keyCode === 27) &&
          $modal.hasClass("is-open")
        ) {
          closeModal();
        }
      });

      window.addEventListener("message", function (event) {
        if (!event.origin || event.origin.indexOf("punchh.com") === -1) {
          return;
        }
        var data = event.data || {};
        if (typeof data === "string") {
          try {
            data = JSON.parse(data);
          } catch (err) {
            return;
          }
        }
        var height = data.contentHeight || data.height;
        if (!height) {
          return;
        }
        if (
          !data.type ||
          data.type === "RESIZE_BODY" ||
          data.type === "NAVIGATION"
        ) {
          setFrameHeight(height);
          if (data.type === "NAVIGATION") {
            $bodyWrap.scrollTop(0);
          }
        }
      });
    })();
  });

  window.onpageshow = function (event) {
    if (event.persisted) {
      window.location.reload();
    }
  };

  $(window).on("load", function () {
    if (
      $(
        ".section-menu_favourites .menu-categories-wrapper:not(.slick-slider) li:first .category-item",
      ).length
    ) {
      $(".products-slider").slick(
        "slickFilter",
        "." +
          $(
            ".section-menu_favourites .menu-categories-wrapper:not(.slick-slider) li:first .category-item",
          ).data("slug"),
      );
      $(
        ".section-menu_favourites .menu-categories-wrapper:not(.slick-slider) li:first",
      ).addClass("active");
      $(
        ".section-menu_favourites .menu-categories-wrapper:not(.slick-slider) li:first .category-item",
      ).attr("aria-pressed", true);
    }

    if (
      $(
        ".section-menu_favourites .menu-categories-wrapper.slick-slider li:first + li .category-item",
      ).length
    ) {
      $(".products-slider").slick(
        "slickFilter",
        "." +
          $(
            ".section-menu_favourites .menu-categories-wrapper.slick-slider li:first + li .category-item",
          ).data("slug"),
      );
      $(
        ".section-menu_favourites .menu-categories-wrapper.slick-slider li:first + li",
      ).addClass("active");
      $(
        ".section-menu_favourites .menu-categories-wrapper.slick-slider li:first + li .category-item",
      ).attr("aria-pressed", true);
    }

    if (
      $(
        '.ctct-inline-form[data-form-id="b4e39eca-0ae2-44aa-9d4b-e2574750845e"] .ctct-form-header',
      ).length
    ) {
      $(
        '.ctct-inline-form[data-form-id="b4e39eca-0ae2-44aa-9d4b-e2574750845e"] .ctct-form-header',
      ).text("Consider This Your Official Invite");
    }

    $("#page").css("opacity", 1);
    $("body").addClass("page-loaded");
    viewportHeight();
    firstSectionHeaderPadding();
    site_contentHeight();
    burgerAnimation();
    checkScroll();
    checkMenuScroll();
    slick_slider_height();

    if ($(".mobile-sticky-cta").length) {
      setTimeout(function () {
        $(".mobile-sticky-cta").addClass("visible");
      }, 1000);
    }

    jQuery(".heading-icon-group").each(function () {
      if (jQuery(this).isInViewport()) {
        jQuery(this).addClass("animated");
      } else {
        jQuery(this).removeClass("animated");
      }
    });
  });

  $(window).resize(function ($) {
    viewportHeight();
    firstSectionHeaderPadding();
    site_contentHeight();
    delay(function () {
      slick_slider_height();
    }, 500);
  });

  $(window).on("orientationchange", function () {
    setTimeout(function () {
      firstSectionHeaderPadding();
    }, 250);
  });

  var lastScrollTop = 0;
  var delta = 5;

  $(window).scroll(function ($) {
    clearTimeout(jQuery.data(this, "scrollTimer"));
    jQuery("body").addClass("scrolling-active");
    jQuery.data(
      this,
      "scrollTimer",
      setTimeout(function () {
        jQuery("body").removeClass("scrolling-active");
      }, 250),
    );

    var nowScrollTop = jQuery(this).scrollTop();
    if (Math.abs(lastScrollTop - nowScrollTop) >= delta) {
      if (nowScrollTop > lastScrollTop) {
        jQuery("body").removeClass("scrolled-up").addClass("scrolled-down");
      } else {
        jQuery("body").removeClass("scrolled-down").addClass("scrolled-up");
      }
      lastScrollTop = nowScrollTop;
    }

    checkScroll();
    burgerAnimation();
    checkMenuScroll();
    activeMenuSection();
    scrollRotate();

    jQuery(".heading-icon-group").each(function () {
      if (jQuery(this).isInViewport()) {
        jQuery(this).addClass("animated");
      } else {
        jQuery(this).removeClass("animated");
      }
    });
  });

  $(window).on("resize scroll", function () {
    delay(function () {
      slick_slider_height();
    }, 500);
  });

  var delay = (function () {
    var timer = 0;
    return function (callback, ms) {
      clearTimeout(timer);
      timer = setTimeout(callback, ms);
    };
  })();

  var touchsupport =
    "ontouchstart" in window ||
    navigator.maxTouchPoints > 0 ||
    navigator.msMaxTouchPoints > 0;
  if (!touchsupport) {
    // browser doesn't support touch
    document.documentElement.className += " non-touch";
  } else {
    document.documentElement.className += " touch";
  }

  //check url
  function validURL(str) {
    var pattern = new RegExp(
      "^(https?:\\/\\/)?" + // protocol
        "((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|" + // domain name
        "((\\d{1,3}\\.){3}\\d{1,3}))" + // OR ip (v4) address
        "(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*" + // port and path
        "(\\?[;&a-z\\d%_.~+=-]*)?" + // query string
        "(\\#[-a-z\\d_]*)?$",
      "i",
    ); // fragment locator
    return !!pattern.test(str);
  }

  function viewportHeight() {
    var header_height = jQuery(".site-header").outerHeight();
    var windowHeight = jQuery(window).height();
    jQuery(".full-viewport-height").css(
      "min-height",
      windowHeight - header_height + "px",
    );
  }

  function firstSectionHeaderPadding() {
    var header_height = jQuery(".site-header").outerHeight();
    jQuery(".page-section:first .section-inner").css(
      "padding-top",
      header_height + "px",
    );
    if (
      $("body.site-id-6 .page-section.section-hero_slider").is(":first-child")
    ) {
      jQuery(
        "body.site-id-6 .page-section.section-hero_slider .section-inner .hero-wrapper-slide",
      ).css("padding-top", header_height + "px");
    }
  }

  function site_contentHeight() {
    var header_height = jQuery(".site-header").outerHeight();
    var footer_height = jQuery(".site-footer").outerHeight();
    var windowHeight = jQuery(window).height();
    jQuery(".site-content").css(
      "min-height",
      windowHeight - header_height - footer_height + "px",
    );
  }

  function msieversion() {
    var ua = window.navigator.userAgent;
    var msie = ua.indexOf("MSIE ");

    if (
      msie > 0 ||
      !!navigator.userAgent.match(/Trident.*rv\:11\./)
    ) // If Internet Explorer, return version number
    {
      jQuery("body").addClass("IE");
      jQuery(".image-cover").each(function () {
        var img_src = jQuery(this).attr("src");
        jQuery(this)
          .parent("div")
          .css("background-image", "url(" + img_src + ")")
          .css("background-size", "cover");
        jQuery(this).remove();
        jQuery(
          ".section-hero .hero-graphics .graphic-1, .section-hero .hero-graphics .graphic-2",
        ).hide();
      });
    } else // If another browser, return 0
    {
      // alert('otherbrowser');
    }

    return false;
  }

  $.fn.isInViewport = function () {
    var elementTop = $(this).offset().top;
    var elementBottom = elementTop + $(this).outerHeight();

    var viewportTop = $(window).scrollTop();
    var viewportBottom = viewportTop + $(window).height();

    return elementBottom > viewportTop && elementTop < viewportBottom;
  };

  function getParameterByName(name) {
    name = name.replace(/[\[]/, "\\\[").replace(/[\]]/, "\\\]");
    var regexS = "[\\?&]" + name + "=([^&#]*)";
    var regex = new RegExp(regexS);
    var results = regex.exec(window.location.href);
    if (results == null) return "";
    else return decodeURIComponent(results[1].replace(/\+/g, " "));
  }

  function checkScroll() {
    if (jQuery(window).scrollTop() > 0) {
      jQuery("body").addClass("scrolled");
    } else {
      jQuery("body").removeClass("scrolled");
    }

    if (jQuery(window).scrollTop() > 500) {
      jQuery("body").addClass("scrolled-500");
    } else {
      jQuery("body").removeClass("scrolled-500");
    }
  }

  function checkMenuScroll() {
    if ($(".section-menu_listing .menu-categories-container").length) {
      var topDistance = $(
        ".section-menu_listing .menu-categories-container",
      ).offset().top;
      if (jQuery(window).scrollTop() > topDistance) {
        jQuery("body").addClass("sticky-menu");
        $(".section-menu_listing .menu-categories-container").offset().top;
      } else {
        jQuery("body").removeClass("sticky-menu");
      }
    }
  }

  function burgerAnimation() {
    if ($(".section-menu_listing .menu-categories").length) {
      var current = window.scrollY;

      var totalHeight =
        jQuery("#the-fatburger").height() + jQuery("#classics").height();
      var totalMargin = 80;

      var newMargin = 80 - totalMargin * (current / totalHeight);

      if (newMargin >= 0) {
        jQuery(".burger-animation .burger-image").css(
          "margin-bottom",
          newMargin,
        );
      } else {
        jQuery(".burger-animation .burger-image").css("margin-bottom", 0);
      }

      if ($("#buffalos-wings-sauces .pattern-bg").length) {
        if (
          jQuery("#buffalos-wings-sauces .pattern-bg").offset().top < current
        ) {
          jQuery(".burger-animation").fadeOut();
        } else {
          jQuery(".burger-animation").fadeIn();
        }
      }
    }
  }

  function forcePageAction(elem) {
    scrollTo(elem);
    forceClick(elem);
  }

  function scrollTo(elem, speed) {
    if (jQuery(elem).length) {
      jQuery("body, html").animate(
        {
          scrollTop: jQuery(elem).offset().top - 40,
        },
        speed != "undefined" ? speed : 1500,
      );
    }
  }

  function forceClick(elem) {
    if (jQuery(elem).length) {
      jQuery(elem).trigger("click");
    }
  }

  function slick_slider_height() {
    jQuery(".slick-slider .slick-slide .post-item-wrapper").css(
      "height",
      "initial",
    );
    jQuery(".slick-slider").each(function () {
      var height = 0;
      jQuery(this)
        .find(".slick-slide .post-item-wrapper")
        .each(function () {
          if (jQuery(this).height() >= height) {
            height = jQuery(this).outerHeight(true);
          }
        });
      jQuery(this)
        .find(".slick-slide .post-item-wrapper")
        .css("height", height + "px");
    });
  }

  function activeMenuSection() {
    var sections = jQuery(".section-menu");
    var nav = jQuery(".section-menu_listing .menu-categories");
    var header_height = jQuery(".header-content").outerHeight();
    var cur_pos = jQuery(this).scrollTop();
    var header_height = 50;
    cur_pos += header_height;

    sections.each(function () {
      var section = jQuery(this);

      var top = jQuery(this).offset().top;
      var height = jQuery(this).outerHeight();
      var bottom = top + height;

      var elementID = jQuery(this).attr("id");

      if (cur_pos >= top && cur_pos <= bottom) {
        if (section.hasClass("current-page")) {
          return false;
        }

        nav.find("li").removeClass("current-page");
        nav.find("li a").attr("aria-pressed", false);
        sections.removeClass("current-page");

        section.addClass("current-page");
        nav
          .find('a[href="#' + section.attr("id") + '"]')
          .parent("li")
          .addClass("current-page");
        nav
          .find('a[href="#' + section.attr("id") + '"]')
          .attr("aria-pressed", true);
      }
    });
  }

  if ($(".badge-icon").length) {
    setTimeout(function () {
      wrapperRotateBackwords =
        (jQuery(".badge-icon").offset().top -
          jQuery(window).height() / 2 +
          jQuery(".badge-icon").height() / 2) /
        17;
      jQuery(".badge-icon").css(
        "transform",
        "rotate(-" + wrapperRotateBackwords + "deg)",
      );
    }, 250);
  }

  function scrollRotate() {
    var spin_img = document.getElementById("spin-img");
    if (spin_img) {
      spin_img.style.transform = "rotate(" + window.pageYOffset / 17 + "deg)";
    }
  }

  $.fn.hasAttr = function (name) {
    return this.attr(name) !== undefined;
  };
})(jQuery);

function openCTA(cta, target) {
  window.open(cta, target);
}

function createCookie(name, value, days) {
  var expires = "";
  if (days) {
    var date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    expires = "; expires=" + date.toUTCString();
  }

  if (typeof value == "object") {
    value = JSON.stringify(value);
  }

  document.cookie = name + "=" + value + expires + "; path=/";
}

function readCookie(name) {
  var nameEQ = name + "=";
  var ca = document.cookie.split(";");
  var cookieValue = "";

  for (var i = 0; i < ca.length; i++) {
    var c = ca[i];
    while (c.charAt(0) == " ") c = c.substring(1, c.length);
    if (c.indexOf(nameEQ) == 0) {
      var cookieValue = c.substring(nameEQ.length, c.length);

      try {
        return JSON.parse(cookieValue);
      } catch (e) {
        return cookieValue;
      }
    }
  }
  return null;
}

function eraseCookie(name) {
  createCookie(name, "", -1);
}

function getParameterByName(name) {
  name = name.replace(/[\[]/, "\\\[").replace(/[\]]/, "\\\]");
  var regexS = "[\\?&]" + name + "=([^&#]*)";
  var regex = new RegExp(regexS);
  var results = regex.exec(window.location.href);
  if (results == null) return "";
  else return decodeURIComponent(results[1].replace(/\+/g, " "));
}
