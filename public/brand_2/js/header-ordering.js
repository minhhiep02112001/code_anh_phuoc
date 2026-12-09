(function () {
    var root = document.getElementById('fzls-confirm');
    if (!root) {
        return;
    }

    var dialog = root.querySelector('.fzls-confirm__dialog');
    var place = document.getElementById('fzls-confirm-place');
    var locationsUrl = root.getAttribute('data-locations-url') || '/locations/';
    var pending = null;
    var lastTrigger = null;
    var COOKIE = 'location_favorite';

    function readOrdering() {
        var parts = document.cookie ? document.cookie.split('; ') : [];
        var i;
        for (i = 0; i < parts.length; i++) {
            if (parts[i].indexOf(COOKIE + '=') !== 0) {
                continue;
            }
            var raw = parts[i].substring(COOKIE.length + 1);
            try {
                var parsed = JSON.parse(decodeURIComponent(raw));
                if (parsed && typeof parsed === 'object' && parsed.city) {
                    return parsed;
                }
            } catch (error) {
                return null;
            }
        }
        return null;
    }

    function writeOrdering(value) {
        var expires = new Date();
        expires.setTime(expires.getTime() + 365 * 24 * 60 * 60 * 1000);
        document.cookie = COOKIE + '=' + encodeURIComponent(JSON.stringify(value)) + '; expires=' + expires.toUTCString() + '; path=/';
    }

    function syncHeaderHeight() {
        var header = document.querySelector('.site-header');
        var content = document.querySelector('.site-header .header-content');
        if (!header || !content) {
            return;
        }
        var height = content.offsetHeight;
        header.style.height = height + 'px';
        document.documentElement.style.setProperty('--fzls-header-height', height + 'px');
    }

    function applyOrdering(data) {
        var city = data && data.city ? data.city : '';
        var places = document.querySelectorAll('.fzls-ordering__place');
        var chips = document.querySelectorAll('.fzls-ordering-chip, .fzls-ordering-bar');
        var order = document.querySelector('.fzls-header-order');
        var index;

        for (index = 0; index < places.length; index++) {
            places[index].textContent = city || 'Select a location';
            places[index].classList.toggle('is-selected', !!city);
        }

        for (index = 0; index < chips.length; index++) {
            chips[index].setAttribute('aria-label', city ? 'Ordering from ' + city + ', change location' : 'Select a location');
        }

        if (order) {
            order.setAttribute('href', document.body.classList.contains('brand-location-page')
                ? '#menu'
                : (data && data.url_order_online ? data.url_order_online : locationsUrl));
            order.removeAttribute('target');
            order.removeAttribute('rel');
        }

        if (!document.body.classList.contains('brand-location-page')) {
            pointOrderNowControls(data && data.url_order_online ? data.url_order_online : '');
        }
    }

    function isGenericOrderNow(node) {
        if (!node || node.hasAttribute('data-fzls-order')) {
            return false;
        }
        if (node.closest('.owl-sl-card, .location-card, .location-cta')) {
            return false;
        }
        var text = (node.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase();
        return text === 'order now' || text.indexOf('order now ') === 0;
    }

    function pointOrderNowControls(url) {
        if (!url) {
            return;
        }
        var nodes = document.querySelectorAll('a, button');
        var index;
        for (index = 0; index < nodes.length; index++) {
            if (!isGenericOrderNow(nodes[index]) || nodes[index].tagName !== 'A') {
                continue;
            }
            nodes[index].setAttribute('href', url);
            nodes[index].removeAttribute('target');
            nodes[index].removeAttribute('rel');
        }
    }

    function confirmSavedStore(trigger) {
        var saved = readOrdering();
        if (!saved || !saved.url_order_online) {
            return false;
        }
        openConfirm({
            id: saved.ID || '',
            city: saved.city || '',
            state: saved.state || '',
            url: saved.url_order_online
        }, trigger || null);
        return true;
    }

    function installOpenCTA() {
        if (!window.openCTA || window.openCTA.__fzlsWrapped) {
            return;
        }
        var previous = window.openCTA;
        var wrapped = function (cta, target) {
            if (confirmSavedStore()) {
                return;
            }
            previous(cta, target);
        };
        wrapped.__fzlsWrapped = true;
        window.openCTA = wrapped;
    }

    function promptClosestLocation() {
        if (!navigator.geolocation || !window.fzlsOrdering) {
            return;
        }

        var savedAtStart = readOrdering();
        var savedId = savedAtStart && savedAtStart.ID ? String(savedAtStart.ID) : '';

        function requestPosition() {
            navigator.geolocation.getCurrentPosition(function (position) {
                window.dispatchEvent(new CustomEvent('dd:user-location-detected', {
                    detail: {
                        lat: position.coords.latitude,
                        lng: position.coords.longitude
                    }
                }));
                var current = readOrdering();
                var currentId = current && current.ID ? String(current.ID) : '';
                if (currentId && currentId !== savedId) {
                    return;
                }
                var body = new URLSearchParams();
                body.set('action', 'fzls_closest_location');
                body.set('nonce', fzlsOrdering.nonce);
                body.set('lat', String(position.coords.latitude));
                body.set('lng', String(position.coords.longitude));
                fetch(fzlsOrdering.ajaxUrl, {
                    method: 'POST',
                    credentials: 'same-origin',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8' },
                    body: body.toString()
                }).then(function (response) {
                    return response.json();
                }).then(function (payload) {
                    var location = payload && payload.success ? payload.data : null;
                    var latest = readOrdering();
                    var latestId = latest && latest.ID ? String(latest.ID) : '';
                    if (!location || !location.city || (latestId && latestId !== savedId)) {
                        return;
                    }
                    writeOrdering(location);
                    applyOrdering(location);
                }).catch(function () { });
            }, function () { }, {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0
            });
        }

        if (!navigator.permissions || !navigator.permissions.query) {
            if (!savedAtStart) {
                requestPosition();
            }
            return;
        }

        navigator.permissions.query({ name: 'geolocation' }).then(function (status) {
            if (status.state === 'denied') {
                return;
            }
            if (status.state === 'granted' && savedAtStart) {
                return;
            }
            requestPosition();
        }).catch(function () {
            if (!savedAtStart) {
                requestPosition();
            }
        });
    }

    function placeLabel(data) {
        var city = data.city || data.name || 'this restaurant';
        return data.state ? city + ', ' + data.state : city;
    }

    function onLocationsPage() {
        var target;
        try {
            target = new URL(locationsUrl, window.location.origin);
        } catch (error) {
            return false;
        }
        return window.location.pathname.replace(/\/+$/, '') === target.pathname.replace(/\/+$/, '');
    }

    function closeConfirm() {
        root.hidden = true;
        document.documentElement.classList.remove('fzls-confirm-open');
        document.body.classList.remove('fzls-confirm-open');
        pending = null;
        if (lastTrigger && typeof lastTrigger.focus === 'function') {
            lastTrigger.focus();
        }
    }

    function openConfirm(data, trigger) {
        pending = data;
        lastTrigger = trigger || null;
        place.textContent = placeLabel(data);
        root.hidden = false;
        document.documentElement.classList.add('fzls-confirm-open');
        document.body.classList.add('fzls-confirm-open');
        syncHeaderHeight();
        var closeButton = root.querySelector('.fzls-confirm__close');
        if (closeButton) {
            closeButton.focus();
        }
    }

    function confirmOrdering() {
        if (!pending || !pending.url) {
            closeConfirm();
            return;
        }
        var next = {
            ID: pending.id,
            city: pending.city || '',
            state: pending.state || '',
            label: placeLabel(pending),
            url_order_online: pending.url
        };
        var url = pending.url;
        writeOrdering(next);
        applyOrdering(next);
        closeConfirm();
        window.open(url, '_blank', 'noopener,noreferrer');
    }

    function switchLocation() {
        if (onLocationsPage()) {
            closeConfirm();
            return;
        }
        window.location.href = locationsUrl;
    }

    function focusable() {
        return root.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    }

    function orderUrlFrom(link) {
        var stored = link.getAttribute('data-order-url') || '';
        if (stored && stored !== '#') {
            return stored;
        }
        var href = link.getAttribute('href') || '';
        if (href && href !== '#' && href.indexOf('javascript:') !== 0) {
            return href;
        }
        return '';
    }

    function orderLinkFrom(event) {
        var link = event.target.closest('[data-fzls-order]');
        if (!link) {
            return null;
        }
        link.removeAttribute('target');
        return link;
    }

    document.addEventListener('pointerdown', function (event) {
        orderLinkFrom(event);
    }, true);

    document.addEventListener('mousedown', function (event) {
        orderLinkFrom(event);
    }, true);

    document.addEventListener('click', function (event) {
        var link = orderLinkFrom(event);
        if (link) {
            event.preventDefault();
            event.stopPropagation();
            openConfirm({
                id: link.getAttribute('data-location-id') || '',
                city: link.getAttribute('data-location-city') || '',
                state: link.getAttribute('data-location-state') || '',
                url: orderUrlFrom(link)
            }, link);
            return;
        }
        var control = event.target.closest('a, button');
        if (!document.body.classList.contains('brand-location-page') && control && isGenericOrderNow(control) && confirmSavedStore(control)) {
            event.preventDefault();
            event.stopPropagation();
        }
    }, true);

    document.addEventListener('auxclick', function (event) {
        if (event.button !== 1 || !orderLinkFrom(event)) {
            return;
        }
        event.preventDefault();
    }, true);

    root.addEventListener('click', function (event) {
        if (event.target.closest('[data-fzls-confirm-dismiss]')) {
            closeConfirm();
            return;
        }
        if (event.target.closest('[data-fzls-confirm-switch]')) {
            switchLocation();
            return;
        }
        if (event.target.closest('[data-fzls-confirm-go]')) {
            confirmOrdering();
        }
    });

    document.addEventListener('keydown', function (event) {
        if (root.hidden) {
            return;
        }
        if (event.key === 'Escape') {
            event.preventDefault();
            closeConfirm();
            return;
        }
        if (event.key !== 'Tab' || !dialog) {
            return;
        }
        var items = focusable();
        if (!items.length) {
            return;
        }
        var first = items[0];
        var last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    });

    window.addEventListener('resize', syncHeaderHeight);
    installOpenCTA();
    applyOrdering(readOrdering());
    if (!document.body.classList.contains('brand-location-page')) {
        promptClosestLocation();
    }
    syncHeaderHeight();
    window.addEventListener('load', function () {
        installOpenCTA();
        applyOrdering(readOrdering());
        syncHeaderHeight();
    });
})();
