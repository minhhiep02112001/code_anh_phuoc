// [START maps_places_autocomplete_addressform]
// This sample uses the Autocomplete widget to help the user select a
// place, then it retrieves the address components associated with that
// place, and then it populates the form fields with those details.
// This sample requires the Places library. Include the libraries=places
// parameter when you first load the API. For example:
// <script
// src="https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY&libraries=places">

let placeSearch;
let autocomplete;
let autocompletes = [];

function initAutocomplete() {
	
    // Create the autocomplete object, restricting the search predictions to
    // geographical location types.
	
	var search_inputs = document.getElementsByClassName('address-search-autocomplete');
	
    if (search_inputs) {
		
		for (var i = 0; i < search_inputs.length; i++) {
			
			var autocomplete = new google.maps.places.Autocomplete(search_inputs[i], {
                types: ["geocode"],
				setComponentRestrictions: "US"
            });
			
			// restrict only to the States
			autocomplete.setComponentRestrictions({
				country: "US",
			});
			
			// save element ID
			autocomplete.inputID  = search_inputs[i].id;
			autocomplete.callback = search_inputs[i].dataset.callback;
			
			// Avoid paying for data that you don't need by restricting the set of
			// place fields that are returned to just the address components.
			autocomplete.setFields(["address_component", "geometry"]);
			
			// When the user selects an address from the drop-down, populate the
			// address fields in the form.
			autocomplete.addListener("place_changed", function() {
								
				var place = this.getPlace();
				var search_input = document.getElementById(place.inputID)
				
				if(typeof window[this.callback] === "function") {
					window[this.callback](place);
				}
			});

			autocompletes.push(autocomplete);
		}
    }


}


// [END maps_places_autocomplete_addressform_fillform]
// [START maps_places_autocomplete_addressform_geolocation]
// Bias the autocomplete object to the user's geographical location,
// as supplied by the browser's 'navigator.geolocation' object.
function geolocate() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position) => {
            const geolocation = {
                lat: position.coords.latitude,
                lng: position.coords.longitude,
            };
            const circle = new google.maps.Circle({
                center: geolocation,
                radius: position.coords.accuracy,
            });
            autocomplete.setBounds(circle.getBounds());
        });
    }
}
// [END maps_places_autocomplete_addressform_geolocation]
// [END maps_places_autocomplete_addressform]

// WPSL - LOCATIONS SEARCH PAGE
// SHOW MESSAGE WHEN THERE IS NO QUERY


jQuery("body").on("DOMSubtreeModified", "#wpsl-stores ul", function() {
    
    if(jQuery("#wpsl-stores ul").html() == "") return;
    if(navigator.permissions) {
        
        navigator.permissions.query({ name: "geolocation" }).then((result) => {
            if (result.state !== "granted" && (jQuery("#wpsl-search-input").val() == "" || jQuery("#wpsl-search-input").hasClass("address-search-autocomplete"))) {
                locationsListHide();
            } else {
                locationsListShow();
            }
        });
    } else if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position) => {
            locationsListShow();
        }, (error) => {
            locationsListHide();
        });
    }
    
    // Favorite Location - select favorite location
    var current_favorite_location = readCookie("location_favorite");
    if(current_favorite_location) {
        jQuery("#wpsl-wrap #wpsl-result-list .locations-list .location-item.item_"+current_favorite_location).addClass('current-favorite-location');
    }
});
function locationsListHide() {
    jQuery( "#wpsl-result-list ul" ).hide();
    jQuery( "#wpsl-search-wrap .slider-range-container" ).hide();
    jQuery( "#wpsl-search-wrap .search-title" ).hide();
    jQuery( "#wpsl-result-list .default-intro" ).remove();
    jQuery( "#wpsl-result-list" ).prepend("<div class='default-intro'><h3>Find a store near you!</h3><p>Use the search bar to find your nearest location or enable location services to use your current location!</p></div>");
}
function locationsListShow() {
    jQuery('#wpsl-search-wrap .search-title .search-count').text(jQuery("#wpsl-stores ul li.location-item").length);
    jQuery( "#wpsl-result-list ul" ).show();
    jQuery( "#wpsl-search-wrap .slider-range-container" ).show();
    jQuery( "#wpsl-search-wrap .search-title" ).show();
    jQuery( "#wpsl-result-list .default-intro" ).remove();
}

function useMyLocation() {
		
	if(navigator.permissions) {
    
        navigator.permissions.query({ name: "geolocation" }).then((result) => {
            if (result.state !== "granted") {
				alert("Please enable location services so we can show you the closest locations based on your current position, or try including city and state combination in your search.");
            } else {
				initWpslMap();
            }
        });
    } else if (navigator.geolocation) {
    
        navigator.geolocation.getCurrentPosition((position) => {
            initWpslMap();
        }, (error) => {
			alert("Please enable location services so we can show you the closest locations based on your current position, or try including city and state combination in your search.");
        });
    }
}

// WPSL - LOCATIONS SEARCH PAGE
// AUTOSEARCH USING URL PARAM

jQuery(document).ready(function () {
	var searchValue = getParameterByName('wpsl-search-input', window.location.href);
	if (searchValue && searchValue.length > 0) {
		jQuery('#wpsl-wrap').css('opacity', '0');
		jQuery(window).on("load", function (e) {
			setTimeout(function () {
				if (jQuery('#wpsl-search-input').length) {
					jQuery('#wpsl-search-input').val(searchValue);
					jQuery('#wpsl-search-btn').trigger('click');
				}
				jQuery('#wpsl-wrap').css('opacity', '1');
			}, 700);
		});
	}


	/* 
	* Locations Page - select favorite Location
	*/
	 jQuery('body').on("click", '.favorite-location', function (e) {

		e.preventDefault();

		var location_favorite = jQuery(this).closest('.location-item').attr('data-store-id');

		// if(jQuery("#wpsl-wrap #wpsl-result-list .locations-list .location-item.item_"+location_favorite).hasClass('current-favorite-location')) {
		// 	jQuery("#wpsl-wrap #wpsl-result-list .locations-list .location-item.item_"+location_favorite).removeClass('current-favorite-location');
		// 	eraseCookie("location_favorite");
		// 	eraseCookie("location_favorite");
		// } else { 
			jQuery("#wpsl-wrap #wpsl-result-list .locations-list .location-item").removeClass('current-favorite-location');
			jQuery("#wpsl-wrap #wpsl-result-list .locations-list .location-item.item_"+location_favorite).addClass('current-favorite-location');
			createCookie("location_favorite", location_favorite, 365);
			getUserLocationSelected(location_favorite);

		// }
	});

});


