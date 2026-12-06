var app = {
            "admin_url": "https://fazolis.com/wp-admin/admin-ajax.php",
            "ajax_url": "https://fazolis.com/wp-admin/admin-ajax.php"
        };
        //# sourceURL=app_object-js-extra

var wpso = {
            "ajaxurl": "https://fazolis.com/wp-admin/admin-ajax.php",
            "nonce": "ab55b00326",
            "user_items": []
        };
        //# sourceURL=wpso-front-scripts-js-extra

(function(d, s, id) {
                                        var js;
                                        if (d.getElementById(id)) {
                                            return;
                                        }
                                        js = d.createElement(s);
                                        js.id = id;
                                        js.src = "https://embedsocial.com/cdn/ht.js";
                                        d.getElementsByTagName("head")[0].appendChild(js);
                                    }(document, "script", "EmbedSocialHashtagScript"));

var fzlsOrdering = {
            "ajaxUrl": "https://fazolis.com/wp-admin/admin-ajax.php",
            "nonce": "a334185b6b"
        };
        //# sourceURL=fzls-header-ordering-js-extra

var wpslSettings = {
            "storeMarker": "map-pin@2x.png",
            "mapType": "roadmap",
            "mapTypeControl": "0",
            "zoomLevel": "4",
            "zoomControls": "0",
            "cameraControl": "",
            "fullscreen": "0",
            "startLatlng": "37.09024,-95.712891",
            "autoZoomLevel": "21",
            "scrollWheel": "1",
            "controlPosition": "left",
            "url": "https://fazolis.com/wp-content/plugins/wp-store-locator/",
            "markerIconProps": {
                "scaledSize": "24,35",
                "origin": "0,0",
                "anchor": "12,35",
                "url": "https://fazolis.com/wp-content/themes/fatburger-fzls/assets/images/wpsl-markers/"
            },
            "storeUrl": "1",
            "maxDropdownHeight": "300",
            "enableStyledDropdowns": "1",
            "mapTabAnchor": "wpsl-map-tab",
            "mapTabAnchorReturn": "",
            "gestureHandling": "auto",
            "directionsTravelMode": "DRIVING",
            "runFitBounds": "1",
            "mapStyle": "[\r\n    {\r\n        \"featureType\": \"all\",\r\n        \"elementType\": \"labels.text.fill\",\r\n        \"stylers\": [\r\n            {\r\n                \"saturation\": 36\r\n            },\r\n            {\r\n                \"color\": \"#3c3434\"\r\n            },\r\n            {\r\n                \"lightness\": 40\r\n            }\r\n        ]\r\n    },\r\n    {\r\n        \"featureType\": \"all\",\r\n        \"elementType\": \"labels.text.stroke\",\r\n        \"stylers\": [\r\n            {\r\n                \"visibility\": \"on\"\r\n            },\r\n            {\r\n                \"color\": \"#ffffff\"\r\n            },\r\n            {\r\n                \"lightness\": 16\r\n            }\r\n        ]\r\n    },\r\n    {\r\n        \"featureType\": \"all\",\r\n        \"elementType\": \"labels.icon\",\r\n        \"stylers\": [\r\n            {\r\n                \"visibility\": \"off\"\r\n            },\r\n            {\r\n                \"color\": \"#3c3434\"\r\n            }\r\n        ]\r\n    },\r\n    {\r\n        \"featureType\": \"administrative\",\r\n        \"elementType\": \"geometry.fill\",\r\n        \"stylers\": [\r\n            {\r\n                \"color\": \"#faf6f2\"\r\n            },\r\n            {\r\n                \"lightness\": 20\r\n            }\r\n        ]\r\n    },\r\n    {\r\n        \"featureType\": \"administrative\",\r\n        \"elementType\": \"geometry.stroke\",\r\n        \"stylers\": [\r\n            {\r\n                \"color\": \"#fefefe\"\r\n            },\r\n            {\r\n                \"lightness\": 17\r\n            },\r\n            {\r\n                \"weight\": 1.2\r\n            }\r\n        ]\r\n    },\r\n    {\r\n        \"featureType\": \"landscape\",\r\n        \"elementType\": \"geometry\",\r\n        \"stylers\": [\r\n            {\r\n                \"color\": \"#faf6f2\"\r\n            },\r\n            {\r\n                \"lightness\": 20\r\n            }\r\n        ]\r\n    },\r\n    {\r\n        \"featureType\": \"poi\",\r\n        \"elementType\": \"geometry\",\r\n        \"stylers\": [\r\n            {\r\n                \"lightness\": 21\r\n            },\r\n            {\r\n                \"color\": \"#faf6f2\"\r\n            }\r\n        ]\r\n    },\r\n    {\r\n        \"featureType\": \"poi.park\",\r\n        \"elementType\": \"geometry\",\r\n        \"stylers\": [\r\n            {\r\n                \"color\": \"#faf6f2\"\r\n            },\r\n            {\r\n                \"lightness\": 21\r\n            }\r\n        ]\r\n    },\r\n    {\r\n        \"featureType\": \"road.highway\",\r\n        \"elementType\": \"geometry.fill\",\r\n        \"stylers\": [\r\n            {\r\n                \"color\": \"#ffffff\"\r\n            },\r\n            {\r\n                \"lightness\": 17\r\n            }\r\n        ]\r\n    },\r\n    {\r\n        \"featureType\": \"road.highway\",\r\n        \"elementType\": \"geometry.stroke\",\r\n        \"stylers\": [\r\n            {\r\n                \"color\": \"#ffffff\"\r\n            },\r\n            {\r\n                \"lightness\": 29\r\n            },\r\n            {\r\n                \"weight\": 0.2\r\n            }\r\n        ]\r\n    },\r\n    {\r\n        \"featureType\": \"road.arterial\",\r\n        \"elementType\": \"geometry\",\r\n        \"stylers\": [\r\n            {\r\n                \"color\": \"#ffffff\"\r\n            },\r\n            {\r\n                \"lightness\": 18\r\n            }\r\n        ]\r\n    },\r\n    {\r\n        \"featureType\": \"road.local\",\r\n        \"elementType\": \"geometry\",\r\n        \"stylers\": [\r\n            {\r\n                \"color\": \"#ffffff\"\r\n            },\r\n            {\r\n                \"lightness\": 16\r\n            }\r\n        ]\r\n    },\r\n    {\r\n        \"featureType\": \"transit\",\r\n        \"elementType\": \"geometry\",\r\n        \"stylers\": [\r\n            {\r\n                \"color\": \"#f2f2f2\"\r\n            },\r\n            {\r\n                \"lightness\": 19\r\n            }\r\n        ]\r\n    },\r\n    {\r\n        \"featureType\": \"water\",\r\n        \"elementType\": \"geometry\",\r\n        \"stylers\": [\r\n            {\r\n                \"color\": \"#c7eced\"\r\n            },\r\n            {\r\n                \"lightness\": 17\r\n            }\r\n        ]\r\n    }\r\n]",
            "startMarker": "",
            "clusterImagePath": "https://fazolis.com/wp-content/themes/fatburger-fzls/assets/images/wpsl-markers/m"
        };
        var wpslMap_0 = {
            "shortCode": {
                "zoomLevel": 4,
                "mapType": "roadmap",
                "mapTypeControl": 0,
                "streetView": 0,
                "scrollWheel": 1,
                "controlPosition": "left"
            },
            "locations": [{
                "store": "Norco",
                "address": "1255 Hamner Avenue",
                "address2": "",
                "city": "Norco",
                "state": "CA",
                "zip": "92860",
                "country": "US",
                "direction_url": "https://maps.google.com/maps?saddr=&daddr=1255+Hamner+Avenue%2CNorco%2CUS&travelmode=drivind",
                "lat": "33.9001372",
                "lng": "-117.5621601",
                "id": 1024050
            }]
        };
        //# sourceURL=wpsl-js-js-extra

/*! This file is auto-generated */
        var e = "script#wp-emoji-settings",
            t = document.querySelector(e);
        if (!(t instanceof HTMLScriptElement)) throw new Error("Element missing: " + e);
        const r = JSON.parse(t.text),
            s = (window._wpemojiSettings = r, "wpEmojiSettingsSupports"),
            o = ["flag", "emoji"];

        function i(e) {
            try {
                var t = {
                    supportTests: e,
                    timestamp: (new Date).valueOf()
                };
                sessionStorage.setItem(s, JSON.stringify(t))
            } catch (e) {}
        }

        function c(e, t, n) {
            e.clearRect(0, 0, e.canvas.width, e.canvas.height), e.fillText(t, 0, 0);
            t = new Uint32Array(e.getImageData(0, 0, e.canvas.width, e.canvas.height).data);
            e.clearRect(0, 0, e.canvas.width, e.canvas.height), e.fillText(n, 0, 0);
            const r = new Uint32Array(e.getImageData(0, 0, e.canvas.width, e.canvas.height).data);
            return t.every((e, t) => e === r[t])
        }

        function p(e, t) {
            e.clearRect(0, 0, e.canvas.width, e.canvas.height), e.fillText(t, 0, 0);
            var n = e.getImageData(16, 16, 1, 1);
            for (let e = 0; e < n.data.length; e++)
                if (0 !== n.data[e]) return !1;
            return !0
        }

        function u(e, t, n, r) {
            switch (t) {
                case "flag":
                    return n(e, "\ud83c\udff3\ufe0f\u200d\u26a7\ufe0f", "\ud83c\udff3\ufe0f\u200b\u26a7\ufe0f") ? !1 : !n(e,
                        "\ud83c\udde8\ud83c\uddf6", "\ud83c\udde8\u200b\ud83c\uddf6") && !n(e,
                        "\ud83c\udff4\udb40\udc67\udb40\udc62\udb40\udc65\udb40\udc6e\udb40\udc67\udb40\udc7f",
                        "\ud83c\udff4\u200b\udb40\udc67\u200b\udb40\udc62\u200b\udb40\udc65\u200b\udb40\udc6e\u200b\udb40\udc67\u200b\udb40\udc7f"
                    );
                case "emoji":
                    return !r(e, "\ud83e\u1fac8")
            }
            return !1
        }

        function f(e, t, n, r) {
            let a;
            const s = (a = "undefined" != typeof WorkerGlobalScope && self instanceof WorkerGlobalScope ?
                    new OffscreenCanvas(300, 150) : document.createElement("canvas")).getContext("2d", {
                    willReadFrequently: !0
                }),
                o = (s.textBaseline = "top", s.font = "600 32px Arial", {});
            return e.forEach(e => {
                o[e] = t(s, e, n, r)
            }), o
        }

        function a(e) {
            var t = document.createElement("script");
            t.src = e, t.defer = !0, document.head.appendChild(t)
        }
        r.supports = {
            everything: !0,
            everythingExceptFlag: !0
        }, new Promise(t => {
            let n = function() {
                try {
                    var e = JSON.parse(sessionStorage.getItem(s));
                    if ("object" == typeof e && "number" == typeof e.timestamp && (new Date).valueOf() < e
                        .timestamp + 604800 && "object" == typeof e.supportTests) return e.supportTests
                } catch (e) {}
                return null
            }();
            if (!n) {
                if ("undefined" != typeof Worker && "undefined" != typeof OffscreenCanvas && "undefined" !=
                    typeof URL && URL.createObjectURL && "undefined" != typeof Blob) try {
                    var e = "postMessage(" + f.toString() + "(" + [JSON.stringify(o), u.toString(), c
                            .toString(), p.toString()
                        ].join(",") + "));",
                        r = new Blob([e], {
                            type: "text/javascript"
                        });
                    const a = new Worker(URL.createObjectURL(r), {
                        name: "wpTestEmojiSupports"
                    });
                    return void(a.onmessage = e => {
                        i(n = e.data), a.terminate(), t(n)
                    })
                } catch (e) {}
                i(n = f(o, u, c, p))
            }
            t(n)
        }).then(e => {
            for (const n in e) r.supports[n] = e[n], r.supports.everything = r.supports.everything && r.supports[n],
                "flag" !== n && (r.supports.everythingExceptFlag = r.supports.everythingExceptFlag && r.supports[
                    n]);
            var t;
            r.supports.everythingExceptFlag = r.supports.everythingExceptFlag && !r.supports.flag, r.supports
                .everything || ((t = r.source || {}).concatemoji ? a(t.concatemoji) : t.wpemoji && t.twemoji && (a(t
                    .twemoji), a(t.wpemoji)))
        });
        //# sourceURL=https://fazolis.com/wp-includes/js/wp-emoji-loader.min.js
