(function($) {
	$(document).ready(function(){
		
		$(window).keyup(function (e) {
			var code = (e.keyCode ? e.keyCode : e.which);
			if (e.key === "Escape") { // escape key maps to keycode `27`
	            $('body').removeClass('keyboard-navigation');
	        } else {
	        	$('body').addClass('keyboard-navigation');
	        }


			// side menu tab navigation
			if (code === 9 && !$("#side-menu *:focus").length && $('body').hasClass('side-menu-is-open') === true) {
				$('body').removeClass('side-menu-is-open');
				$('.side-menu-trigger').focus();
				$('.side-menu-trigger').attr('aria-expanded', false);
			}
			if (code === 16 && !$("#side-menu *:focus").length && $('body').hasClass('side-menu-is-open') === true) {
				$('body').removeClass('side-menu-is-open');
				$('.side-menu-trigger').focus();
				$('.side-menu-trigger').attr('aria-expanded', false);
			}

			// slider boxes tab navigation
			if (code === 9 && $(".section-slider_boxes .box-item .bt:focus").length) {
				$(".section-slider_boxes .box-item .bt:focus").closest('.box-item').addClass('hover');
			}
			if (code === 9 && !$(".section-slider_boxes .box-item .bt:focus").length) {
				$(".section-slider_boxes .box-item").removeClass('hover');
			}
			if (code === 16 && $(".section-slider_boxes .box-item .bt:focus").length) {
				$(".section-slider_boxes .box-item .bt:focus").closest('.box-item').addClass('hover');
			}
			if (code === 16 && !$(".section-slider_boxes .box-item .bt:focus").length) {
				$(".section-slider_boxes .box-item").removeClass('hover');
			}


			// tooltip tab navigation
			if (code === 9 && !$(".tooltip_text *:focus").length && $('.tooltip-wrapper').hasClass('active') === true) {
				$('.tooltip-wrapper').removeClass('active');
				$('.tooltip-icon').attr('aria-expanded', false);
			}
			if (code === 16 && !$(".tooltip_text *:focus").length && $('.tooltip-wrapper').hasClass('active') === true) {
				$('.tooltip-wrapper').removeClass('active');
				$('.tooltip-icon').attr('aria-expanded', false);
			}

		});

		$(document).click(function() {
		  	$('body').removeClass('keyboard-navigation');
		});

		$('.skip-to-content').click(function(e){   
			e.preventDefault();
			$('html, body').animate({ scrollTop: jQuery('#content').offset().top - jQuery('.site-header').outerHeight() - 50 }, "slow");
			$(this).blur(); 
			$("#content").attr("tabindex",-1).focus();
		});

	});


	$(window).on('load', function () {
        
        
	});
	
})(jQuery);