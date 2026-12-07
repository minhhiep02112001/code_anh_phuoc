var brand2Base = (window.__BRAND2_BASE__ || '/brand_2').replace(/\/$/, '');

var app = {
    admin_url: '/',
    ajax_url: '/'
};

var wpso = {
    ajaxurl: '/',
    nonce: '',
    user_items: []
};

var fzlsOrdering = {
    ajaxUrl: '/',
    nonce: ''
};

var wpslSettings = {
    storeMarker: 'map-pin@2x.png',
    mapType: 'roadmap',
    mapTypeControl: '0',
    zoomLevel: '4',
    zoomControls: '0',
    cameraControl: '',
    fullscreen: '0',
    startLatlng: '37.09024,-95.712891',
    autoZoomLevel: '21',
    scrollWheel: '1',
    controlPosition: 'left',
    url: brand2Base + '/vendor/wpsl/',
    markerIconProps: {
        scaledSize: '24,35',
        origin: '0,0',
        anchor: '12,35',
        url: brand2Base + '/img/wpsl-markers/'
    },
    storeUrl: '1',
    maxDropdownHeight: '300',
    enableStyledDropdowns: '1',
    mapTabAnchor: 'wpsl-map-tab',
    mapTabAnchorReturn: '',
    gestureHandling: 'auto',
    directionsTravelMode: 'DRIVING',
    runFitBounds: '1',
    mapStyle: '[]',
    startMarker: '',
    clusterImagePath: brand2Base + '/img/wpsl-markers/m'
};