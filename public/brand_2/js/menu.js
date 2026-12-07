jQuery(function ($) {
    

    if(jQuery('.menu-navigation .menu-categories-wrapper').length) {

        var containerWidth = 0;
        var tablinks = document.getElementsByClassName("menu-nav-item");
        for (i = 0; i < tablinks.length; i++) {
            containerWidth += tablinks[i].offsetWidth;
        }

        var container = document.querySelector('.menu-navigation .menu-categories-wrapper');
        container.style.width = containerWidth + 'px';

        
        function menuOnScroll() {
            jQuery(document).scroll(function () {
                var element = document.querySelector(".menu-navigation .menu-categories-wrapper li.current-page"),
                    elementWidth = element.offsetWidth,
                    elementPosition = element.offsetLeft,
                    outerContent = document.querySelector(".menu-navigation"),
                    containerHalf = outerContent.offsetWidth / 2;

                // element.scrollIntoView({ behavior: "smooth", inline: "center" });
                if (elementPosition > (containerHalf - (elementWidth / 2))) {
                    outerContent.scrollLeft = parseInt(elementPosition - (containerHalf - (elementWidth / 2)));
                } else if (elementPosition == 0) {
                    outerContent.scrollLeft = 0
                }
            });
        }
        menuOnScroll();
        window.addEventListener('resize', menuOnScroll);


        $(document).on('click', '.category-right-arrow', function (e) {

            if(jQuery('.menu-navigation .menu-categories-wrapper li.current-page').next('li').length && !jQuery(".menu-navigation .menu-categories-wrapper li.current-scrolled-page").length) {
                jQuery('.menu-navigation .menu-categories-wrapper li.current-page').next('li').addClass('current-scrolled-page');
            }

            var menuParentContainerWidth = jQuery(".menu-navigation").outerWidth();
            var menuParentContainerleft = jQuery(".menu-navigation").offset().left;
            var menuParentContainerRight = (menuParentContainerWidth + 65) + menuParentContainerleft;

            var menuContainerWidth = jQuery(".menu-navigation .menu-categories-wrapper").outerWidth();
            var menuContainerleft = jQuery(".menu-navigation .menu-categories-wrapper").offset().left;
            var menuContainerRight = menuContainerWidth + menuContainerleft;

            if(menuParentContainerRight < menuContainerRight) {

                if(jQuery(".menu-navigation .menu-categories-wrapper li.current-scrolled-page").length) {
                    if(jQuery('.menu-navigation .menu-categories-wrapper li.current-scrolled-page').next('li').length) {
                        jQuery('.menu-navigation .menu-categories-wrapper li.current-scrolled-page').removeClass('current-scrolled-page').next('li').addClass('current-scrolled-page');
                    }
                    var element = document.querySelector(".menu-navigation .menu-categories-wrapper li.current-scrolled-page");
                }
                
                var elementWidth = element.offsetWidth,
                    elementPosition = element.offsetLeft,
                    outerContent = document.querySelector(".menu-navigation"),
                    containerHalf = outerContent.offsetWidth / 2;
                if (elementPosition > (containerHalf - (elementWidth / 2))) {
                    //outerContent.scrollLeft = parseInt(elementPosition - (containerHalf - (elementWidth / 2)));
                    jQuery(".menu-navigation").animate({scrollLeft: parseInt(elementPosition - (containerHalf - (elementWidth / 2)))}, 500);
                } else {
                    outerContent.scrollLeft = 0;
                    jQuery(".menu-navigation").animate({scrollLeft: 0}, 500);
                }
            }
        });
          
        $(document).on('click', '.category-left-arrow', function (e) {

            var menuParentContainerWidth = jQuery(".menu-navigation").outerWidth();
            var menuParentContainerleft = jQuery(".menu-navigation").offset().left;

            var menuContainerWidth = jQuery(".menu-navigation .menu-categories-wrapper").outerWidth();
            var menuContainerleft = jQuery(".menu-navigation .menu-categories-wrapper").offset().left;

            if(menuParentContainerleft > menuContainerleft) {
                if(jQuery(".menu-navigation .menu-categories-wrapper li.current-scrolled-page").length) {
                    if(jQuery('.menu-navigation .menu-categories-wrapper li.current-scrolled-page').prev('li').length) {
                        jQuery('.menu-navigation .menu-categories-wrapper li.current-scrolled-page').removeClass('current-scrolled-page').prev('li').addClass('current-scrolled-page');
                    }
                    var element = document.querySelector(".menu-navigation .menu-categories-wrapper li.current-scrolled-page");
                } else {
                    if(jQuery('.menu-navigation .menu-categories-wrapper li.current-page').prev('li').length) {
                        jQuery('.menu-navigation .menu-categories-wrapper li.current-page').prev('li').addClass('current-scrolled-page');
                    }
                    var element = document.querySelector(".menu-navigation .menu-categories-wrapper li.current-scrolled-page");
                    
                }
            
                var elementWidth = element.offsetWidth,
                    elementPosition = element.offsetLeft,
                    outerContent = document.querySelector(".menu-navigation"),
                    containerHalf = outerContent.offsetWidth / 2;
                if (elementPosition > (containerHalf - (elementWidth / 2))) {
                    jQuery(".menu-navigation").animate({scrollLeft: parseInt(elementPosition - (containerHalf - (elementWidth / 2)))}, 500);
                } else {
                    jQuery(".menu-navigation").animate({scrollLeft: 0}, 500);
                }
            }
        });
    }

    $(document).ready(function () {
        checkMenuCategoriesWidth();
    });

    $(window).on('load', function () {
        checkMenuCategoriesWidth();
    });

    $(window).resize(function ($) {
        checkMenuCategoriesWidth();
    });

    $(window).scroll(function ($) {
        checkMenuCategoriesWidth();
    });   


    function checkMenuCategoriesWidth() {
        var menuCategoriesWidth = jQuery('.section-menu_listing .menu-categories-container .menu-categories').outerWidth(); 
        var menuCategoriesListWidth = jQuery('.section-menu_listing .menu-categories-container .menu-categories .menu-categories-wrapper').outerWidth(); 

        if(menuCategoriesWidth >= menuCategoriesListWidth ) {
            jQuery('.menu-categories-inner .category-arrow').addClass('hide-arrow');
        } else {
            jQuery('.menu-categories-inner .category-arrow').removeClass('hide-arrow');
        }
    }
});