jQuery(document).ready(function ($) {

	// if(jQuery(window).width() > 1024) return false;

	// read user geolocation and update nearby location
	// The store locator page asks for location itself. A second prompt here
	// cancels the browser permission dialog before the visitor can answer.
	if (!readCookie("location_shared") && !document.querySelector('.owl-sl-page') && !document.body.classList.contains('brand-location-page')) {
		console.log("determine");
		getUserLocation();
	}
	else if (readCookie("location_favorite")) {
		var favoriteNearby = readCookie("location_nearby");
		if (favoriteNearby && typeof favoriteNearby === "object") {
			showLocation(favoriteNearby, true);
		}
	}
	else if (readCookie("location_nearby")) {
		var nearbyLocation = readCookie("location_nearby");
		if (nearbyLocation && typeof nearbyLocation === "object") {
			showLocation(nearbyLocation);
		}
	}

	// location switcher - FORM
	$(document).on('submit', '#closest-location-search-form', function (e) {
		e.preventDefault();
		return false;
	});

	// location switcher - LIST
	$(document).on('click', '.locations-listing a', function () {

		var locationId = $(this).data('id');
		getUserLocationSelected(locationId);

		$('.locations-listing .row').html("");
		$('#closest-location-search').val("");

		jQuery(".is-close").trigger("click");

	});

	$('#open-dd a').on('click', function () {
		$('#locations').toggleClass('show-dd');
	});

	$(document).mouseup(function (e) {

		var dropdown_menu = $("#locations");
		var dropdown_menu_trigger = $("#open-dd");

		if ((!dropdown_menu.is(e.target) && dropdown_menu.has(e.target).length === 0) && (!dropdown_menu_trigger.is(e.target) && dropdown_menu_trigger.has(e.target).length === 0)) {
			$('#locations').removeClass('show-dd');
		}
	});

	$('.location-opener').on('click', function () {
		var height = $('.location-bottom').outerHeight();
		$('.location-bottom-bar').get(0).style.setProperty("--bottom", height + 'px');
		$('.location-bottom-bar').toggleClass('show-more');
		$(this).toggleClass('active');
	});

	if ($('.banner-enabled').length) {
		$('.sticky-menu').css('top', $('#header').outerHeight());
	}
});

function getUserLocation() {

	if (navigator.geolocation) {

		navigator.geolocation.getCurrentPosition(
			// Success function
			getUserLocationShared,
			// Error function
			null,
			// Options. See MDN for details.
			{
				enableHighAccuracy: true,
				timeout: 5000,
				maximumAge: 0
			}
		);
	}
}

function getUserLocationShared(position) {

	jQuery.ajax({
		type: "post",
		url: app['ajax_url'],
		dataType: 'json',
		data: {
			action: "locations_get_nearby",
			user_lat: position.coords.latitude,
			user_lng: position.coords.longitude,
			nonce: app['fc_nonce']
		},
		success: function (response) {

			if (response.status == "success") {
				createCookie("location_shared", position.coords.latitude + ":" + position.coords.longitude, 0);
				createCookie("location_nearby", response.location, 0);

				showLocation(response.location);
			} else {
				alert("An error ocurred while changing your location.");
			}
		}
	});
}

function getUserLocationSelected(locationId) {

	var user_coords = readCookie("location_shared");
	user_coords = user_coords.split(":");

	if (user_coords) {

		jQuery.ajax({
			type: "post",
			url: app['ajax_url'],
			dataType: 'json',
			data: {
				action: "locations_get_nearby",
				location_id: locationId,
				user_lat: user_coords[0],
				user_lng: user_coords[1],
				nonce: app['fc_nonce']
			},
			success: function (response) {

				if (response.status == "success") {
					createCookie("location_nearby", response.location, 365);
					createCookie("location_favorite", locationId, 365);

					showLocation(response.location);
				} else {
					alert("An error ocurred while changing your desired location.");
				}
			}
		});
	}
}

function showLocation(locationData, favorite = false) {

	wrapper = jQuery(".section-closest_location");

	// General
	jQuery(".current-location", wrapper).text(locationData.title);

	jQuery(".distance span", wrapper).text(locationData.distance);
	jQuery(".address", wrapper).html(locationData.address_complete);
	jQuery(".hours span", wrapper).text(locationData.business_hours_today);

	var business_hours_today = locationData.business_hours_today;
	console.log('business_hours_today: ' + business_hours_today);
	if (business_hours_today && business_hours_today.length > 1 && business_hours_today != 'Closed') {
		if (business_hours_today.indexOf("-") !== false) {
			business_hours_today = business_hours_today.split('-')[1];
		}
		jQuery(".closing-hours span", wrapper).text(business_hours_today);
	} else {
		jQuery(".closing-hours", wrapper).hide();
	}

	var delivery_hours_today = locationData.delivery_hours_today;

	if (delivery_hours_today && delivery_hours_today.length > 1 && delivery_hours_today != 'Closed') {
		if (delivery_hours_today.indexOf("-") !== false) {
			delivery_hours_today = delivery_hours_today.split('-')[1];
		}
		jQuery(".closing-hours-delivery span", wrapper).text(delivery_hours_today).parent().show();
	} else {
		jQuery(".closing-hours-delivery", wrapper).hide();
	}

	// CO-Branded
	if (locationData.co_branded_store) {
		jQuery(".co-branded-wrapper", wrapper).show();
		jQuery("body").addClass('co-branded-wrapper-visible');
		jQuery(".co-branded-wrapper .co-branded-logo img", wrapper).attr("src", locationData.co_branded_store_logo);
		jQuery(".co-branded-wrapper .co-branded-name", wrapper).text(locationData.co_branded_store_name);
	} else {
		jQuery(".co-branded-wrapper", wrapper).hide();
		jQuery(".co-branded-wrapper", wrapper).removeClass('co-branded-wrapper-visible');
	}

	// CTA
	if (locationData.url_order_online) {
		jQuery('.order-url', wrapper).attr('href', locationData.url_order_online).removeClass('d-none');
	} else {
		jQuery('.order-url', wrapper).attr('href', '').addClass('d-none');
	}

	if (favorite) {
		jQuery(".section-closest_location .top-closest-location .location-wrapper .location-info h2").text("Favorite Location: ");
	}

	jQuery(".section-closest_location").show();
	jQuery("body").addClass('closest-location-visible');
	if (jQuery(".section-closest_location").length) {
		jQuery(".site-header").addClass('closest_location-visible');
	}
}

function switchLocationSearch(place) {

	jQuery.ajax({
		type: "post",
		url: app['ajax_url'],
		dataType: 'json',
		data: {
			action: "locations_search",
			user_lat: place.geometry.location.lat(),
			user_lng: place.geometry.location.lng(),
			nonce: app['fc_nonce']
		},
		success: function (response) {

			if (response.status == "success") {

				jQuery(".results-count").text(response.locations.length + (response.locations.length == 1 ? " RESULT" : " RESULTS")).show();
				jQuery(".locations-listing .row").html("");

				jQuery.each(response.locations, function (index, locationData) {

					jQuery("#locations-nearby-search .modal-title").text("Select Closest Location");

					locationHTML = jQuery(jQuery("#locations-listing-template").html());
					jQuery("a", locationHTML).data("id", locationData.ID);
					jQuery(".title", locationHTML).text(locationData.title);
					jQuery(".address", locationHTML).html(locationData.address_complete);
					jQuery(".distance", locationHTML).text(locationData.distance);

					locationHTML.appendTo(".locations-listing .row");
				});


			} else {
				jQuery(".locations-listing .row").html('<div class="col-12 column">' + response.message + '</div>');
				jQuery(".results-count").hide();

				jQuery("#locations-nearby-search .modal-title").text("Enter Your Address");
			}
		}
	});
}