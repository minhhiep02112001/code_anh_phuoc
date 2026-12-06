@php
    $medias = $post->media->all();
    $photos = collect($medias)->where('type', 'photo')->values();
    $menus = collect($medias)->where('type', 'menu')->values();
    $aboutGroups = collect($abouts ?? [])->where('parent_id', 0);
    $rating = $post->google_review ?? 5;
    $timeSchedule = exportTimeOpen($post->time_open ?? '');
    $todayName = \Carbon\Carbon::now()->format('l');
    $todayHours = '';
    foreach ($timeSchedule as $row) {
        if (stripos($row['day'], substr($todayName, 0, 3)) !== false) {
            $todayHours = $row['hours'];
            break;
        }
    }
    if (!$todayHours && !empty($timeSchedule[0]['hours'])) {
        $todayHours = $timeSchedule[0]['hours'];
    }
    $postAddress = trim(str_replace(['Address', 'address'], '', $post->address ?? ''));
    $postMapLink = $post->link_map ?: ($postAddress
        ? 'https://www.google.com/maps/search/?api=1&query=' . urlencode($postAddress)
        : '#');
@endphp



<!DOCTYPE html>
<html lang="en-US" class="no-js no-svg">

<head>
    <meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="format-detection" content="telephone=no">
    <meta name='robots' content='index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' />

    <!-- This site is optimized with the Yoast SEO plugin v26.6 - https://yoast.com/wordpress/plugins/seo/ -->
    @includes('front_end.block.config_seo_header')
    <link rel='stylesheet' id='wpsl-styles-css'
        href='https://fazolis.com/wp-content/plugins/wp-store-locator/css/styles.min.css?ver=2.2.261' media='all' />
    <link rel='stylesheet' id='bootstrap-reboot-css'
        href='https://fazolis.com/wp-content/themes/fatburger/assets/css/bootstrap-reboot.min.css?ver=1.0.0'
        media='all' />
    <link rel='stylesheet' id='bootstrap-grid-css'
        href='https://fazolis.com/wp-content/themes/fatburger/assets/css/bootstrap-grid.min.css?ver=1.0.0'
        media='all' />
    <link rel='stylesheet' id='slick-css'
        href='https://fazolis.com/wp-content/themes/fatburger/assets/css/slick.css?ver=1.0.0' media='all' />
    <link rel='stylesheet' id='fancybox-css'
        href='https://fazolis.com/wp-content/themes/fatburger/assets/css/fancybox.css?ver=1.0.0' media='all' />
    <link rel='stylesheet' id='styles-css'
        href='https://fazolis.com/wp-content/uploads/wp-less/fatburger/assets/less/style-9f7a63b164.css'
        media='all' />
    <link rel='stylesheet' id='main-css'
        href='https://fazolis.com/wp-content/themes/fatburger/assets/css/style.css?ver=1.0.0' media='all' />
    <link rel='stylesheet' id='theme-child-nouislider-css'
        href='https://fazolis.com/wp-content/themes/fatburger-fzls/assets/css/nouislider.min.css?ver=7.1.5'
        media='all' />
    <link rel='stylesheet' id='theme-child-less-css'
        href='https://fazolis.com/wp-content/uploads/wp-less/fatburger-fzls/assets/less/styles-7c0913bebb.css'
        media='all' />
    <script id="jquery-core-js" src="https://fazolis.com/wp-includes/js/jquery/jquery.min.js?ver=3.7.1"></script>
    <script id="jquery-migrate-js" src="https://fazolis.com/wp-includes/js/jquery/jquery-migrate.min.js?ver=3.4.1"></script>
    <script src="{{ asset('assets/js/brand_new.js') }}"></script>

    <script id="wpso-front-scripts-js"
        src="https://fazolis.com/wp-content/plugins/wp-sort-order/js/front-scripts.js?ver=2026120530"></script>
    <link rel="https://api.w.org/" href="https://fazolis.com/wp-json/" />
    <link rel="alternate" title="JSON" type="application/json"
        href="https://fazolis.com/wp-json/wp/v2/wpsl_stores/1024050" />
    <link rel="EditURI" type="application/rsd+xml" title="RSD" href="https://fazolis.com/xmlrpc.php?rsd" />
    <link rel='shortlink' href='https://fazolis.com/?p=1024050' />
    <link rel="icon" href="https://fazolis.com/wp-content/uploads/sites/8/2024/02/favicon-5.png" sizes="32x32" />
    <link rel="icon" href="https://fazolis.com/wp-content/uploads/sites/8/2024/02/favicon-5.png" sizes="192x192" />
    <link rel="apple-touch-icon" href="https://fazolis.com/wp-content/uploads/sites/8/2024/02/favicon-5.png" />
    <meta name="msapplication-TileImage"
        content="https://fazolis.com/wp-content/uploads/sites/8/2024/02/favicon-5.png" />
    <link rel="stylesheet" href="{{ asset('assets/css/brand_new.css') }}">
</head>

<body
    class="wp-singular wpsl_stores-template-default single single-wpsl_stores postid-1024050 wp-theme-fatburger wp-child-theme-fatburger-fzls  site-id-8">

    <div id="page" class="site" style="opacity: 0;">
        <header id="header" class="site-header" role="banner">
            <div class="header-content">
                <div class="header-bar">
                    <div class="header-start">
                        <button type="button" class="header-burger side-menu-trigger" aria-expanded="false"
                            aria-controls="side-menu" aria-label="Open menu">
                            <span class="header-nav-icon header-nav-icon--menu"><svg width="32" height="32"
                                    viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"
                                    aria-hidden="true" focusable="false">
                                    <path d="M4 10.2H28" stroke="currentColor" stroke-width="2"
                                        stroke-linecap="round" />
                                    <path d="M4 16H28" stroke="currentColor" stroke-width="2"
                                        stroke-linecap="round" />
                                    <path d="M4 21.8H28" stroke="currentColor" stroke-width="2"
                                        stroke-linecap="round" />
                                </svg>
                            </span>
                            <span class="header-nav-icon header-nav-icon--close"><svg width="30" height="30"
                                    viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg"
                                    aria-hidden="true" focusable="false">
                                    <path d="M8 8L22 22M22 8L8 22" stroke="currentColor" stroke-width="2"
                                        stroke-linecap="round" />
                                </svg>
                            </span>
                        </button>
                        <a href="https://fazolis.com/" class="logo" aria-label="Fazoli&#039;s home">
                            <picture>
                                <source media="(min-width: 1024px)"
                                    srcset="https://fazolis.com/wp-content/uploads/sites/8/2024/02/Logo.svg">
                                <img src="https://fazolis.com/wp-content/uploads/sites/8/2024/02/Logo.svg"
                                    alt="">
                            </picture>
                        </a>
                        <nav class="header-menu" aria-label="Primary">
                            <ul id="menu-primary-menu" class="">
                                @if (!empty($post->content))
                                    <li id="menu-item-1020419"
                                        class="menu-item menu-item-type-post_type menu-item-object-page menu-item-1020419">
                                        <a href="#overview">Overview</a>
                                    </li>
                                @endif

                                @if ($aboutGroups->count())
                                    <li id="menu-item-1022182"
                                        class="menu-item menu-item-type-post_type menu-item-object-page menu-item-1022182">
                                        <a href="#about">About</a>
                                    </li>
                                @endif
                                @if ($photos->count())
                                    <li id="menu-item-1020421"
                                        class="menu-item menu-item-type-custom menu-item-object-custom menu-item-1020421">
                                        <a target="_blank" href="#photos">Photos</a>
                                    </li>
                                @endif
                                @if ($menus->count() || !empty($products))
                                    <li id="menu-item-1020421"
                                        class="menu-item menu-item-type-custom menu-item-object-custom menu-item-1020421">
                                        <a target="_blank" href="#menu">Menu</a>
                                    </li>
                                @endif

                                @if (!empty($comments) && collect($comments)->count())
                                    <li id="menu-item-1021120"
                                        class="menu-item menu-item-type-post_type menu-item-object-page menu-item-1021120">
                                        <a href="#reviews">Reviews</a>
                                    </li>
                                @endif


                                <li id="menu-item-1021120"
                                    class="menu-item menu-item-type-post_type menu-item-object-page menu-item-1021120">
                                    <a href="#location">Location</a>
                                </li>

                            </ul>
                            <button type="button" class="header-more side-menu-trigger" aria-expanded="false"
                                aria-controls="side-menu">
                                <span class="header-more__icon header-nav-icon header-nav-icon--menu"
                                    aria-hidden="true"><svg width="32" height="32" viewBox="0 0 32 32"
                                        fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"
                                        focusable="false">
                                        <path d="M4 10.2H28" stroke="currentColor" stroke-width="2"
                                            stroke-linecap="round" />
                                        <path d="M4 16H28" stroke="currentColor" stroke-width="2"
                                            stroke-linecap="round" />
                                        <path d="M4 21.8H28" stroke="currentColor" stroke-width="2"
                                            stroke-linecap="round" />
                                    </svg>
                                </span>
                                <span class="header-more__icon header-nav-icon header-nav-icon--close"
                                    aria-hidden="true"><svg width="30" height="30" viewBox="0 0 30 30"
                                        fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"
                                        focusable="false">
                                        <path d="M8 8L22 22M22 8L8 22" stroke="currentColor" stroke-width="2"
                                            stroke-linecap="round" />
                                    </svg>
                                </span>
                                <span class="header-more__label">More</span>
                            </button>
                        </nav>
                    </div>
                    <div class="header-end">
                        <a class="fzls-ordering-chip" href="https://fazolis.com/locations/"
                            aria-label="Select a location">
                            <span class="fzls-ordering__pin" aria-hidden="true"><svg width="16" height="16"
                                    viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"
                                    aria-hidden="true" focusable="false">
                                    <path
                                        d="M8 1.33C6.48 1.33 5.25 2.56 5.25 4.08C5.25 6.42 8 9.75 8 9.75C8 9.75 10.75 6.42 10.75 4.08C10.75 2.56 9.52 1.33 8 1.33Z"
                                        fill="#F2C744" />
                                    <circle cx="8" cy="4.08" r="1.1" fill="#2B5233" />
                                    <path d="M3.5 13.67H12.5" stroke="#F2C744" stroke-width="1.2"
                                        stroke-linecap="round" />
                                </svg>
                            </span>
                            <span class="fzls-ordering__copy">
                                <span class="fzls-ordering__label">Ordering From</span>
                                <span class="fzls-ordering__place">Select a location</span>
                            </span>
                            <span class="fzls-ordering__chevron" aria-hidden="true"><svg width="16"
                                    height="16" viewBox="0 0 16 16" fill="none"
                                    xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
                                    <path d="M4.2 6.2L8 10L11.8 6.2" stroke="#F2C744" stroke-width="1.4"
                                        stroke-linecap="round" stroke-linejoin="round" />
                                </svg>
                            </span>
                        </a>
                        <a class="fzls-header-order" href="https://fazolis.com/locations/">Order now</a>
                    </div>
                </div>
                <a class="fzls-ordering-bar" href="https://fazolis.com/locations/" aria-label="Select a location">
                    <span class="fzls-ordering__pin" aria-hidden="true"><svg width="16" height="16"
                            viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"
                            focusable="false">
                            <path
                                d="M8 1.33C6.48 1.33 5.25 2.56 5.25 4.08C5.25 6.42 8 9.75 8 9.75C8 9.75 10.75 6.42 10.75 4.08C10.75 2.56 9.52 1.33 8 1.33Z"
                                fill="#F2C744" />
                            <circle cx="8" cy="4.08" r="1.1" fill="#2B5233" />
                            <path d="M3.5 13.67H12.5" stroke="#F2C744" stroke-width="1.2" stroke-linecap="round" />
                        </svg>
                    </span>
                    <span class="fzls-ordering__copy">
                        <span class="fzls-ordering__label">Ordering From</span>
                        <span class="fzls-ordering__place">Select a location</span>
                    </span>
                    <span class="fzls-ordering__pencil" aria-hidden="true"><svg preserveAspectRatio="none"
                            overflow="visible" style="display: block;" width="20" height="20"
                            viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g id="edit">
                                <path id="Vector"
                                    d="M16.5417 6.125L13.875 3.45833L14.75 2.58333C14.9861 2.34722 15.2812 2.23264 15.6354 2.23958C15.9896 2.24653 16.2847 2.36806 16.5208 2.60417L17.4167 3.5C17.6528 3.73611 17.7708 4.02778 17.7708 4.375C17.7708 4.72222 17.6528 5.01389 17.4167 5.25L16.5417 6.125ZM3.125 17.5C2.94444 17.5 2.79514 17.441 2.67708 17.3229C2.55903 17.2049 2.5 17.0556 2.5 16.875V15.0833C2.5 15 2.51389 14.9236 2.54167 14.8542C2.56944 14.7847 2.61806 14.7153 2.6875 14.6458L13 4.33333L15.6667 7L5.35417 17.3125C5.28472 17.3819 5.21528 17.4306 5.14583 17.4583C5.07639 17.4861 5 17.5 4.91667 17.5H3.125Z"
                                    fill="#F2C744" />
                            </g>
                        </svg>
                    </span>
                </a>

                <nav id="side-menu">
                    <div class="side-menu-wrapper">
                        <div class="main-menu-container">
                            <a style="display:none;" class="close-side-menu" href="javascript:void(0);"
                                role="button" aria-expanded="false" aria-label="CloseSide Menu">
                                <svg xmlns="http://www.w3.org/2000/svg" width="34" height="43"
                                    viewBox="0 0 34 43" fill="none">
                                    <path
                                        d="M28.5403 20.2554L4.01177 29.9181C3.13302 30.2643 2.68529 31.2676 3.01173 32.1591L3.09459 32.3854C3.42104 33.2768 4.39804 33.7189 5.27679 33.3727L29.8053 23.71C30.684 23.3638 31.1318 22.3605 30.8053 21.469L30.7225 21.2427C30.396 20.3513 29.419 19.9092 28.5403 20.2554Z"
                                        fill="#D01240" />
                                    <path
                                        d="M5.27676 20.2554L29.8052 29.9181C30.684 30.2643 31.1317 31.2676 30.8053 32.1591L30.7224 32.3854C30.396 33.2768 29.419 33.7189 28.5402 33.3727L4.01174 23.71C3.13299 23.3638 2.68526 22.3605 3.0117 21.469L3.09456 21.2427C3.42101 20.3513 4.39801 19.9092 5.27676 20.2554Z"
                                        fill="#D01240" />
                                    <path
                                        d="M29.9481 36.0264H4.24287C3.76848 36.0264 3.38391 36.4025 3.38391 36.8665V39.9937C3.38391 40.4577 3.76848 40.8338 4.24287 40.8338H29.9481C30.4225 40.8338 30.807 40.4577 30.807 39.9937V36.8665C30.807 36.4025 30.4225 36.0264 29.9481 36.0264Z"
                                        stroke="#D01240" stroke-width="3" stroke-linejoin="round" />
                                    <path
                                        d="M2.11145 15.3356C2.11145 7.97054 8.08199 2 15.447 2H18.2032C25.5683 2 31.5388 7.97054 31.5388 15.3356V15.3356C31.5388 16.5631 30.5437 17.5582 29.3162 17.5582H4.33404C3.10654 17.5582 2.11145 16.5631 2.11145 15.3356V15.3356Z"
                                        stroke="#D01240" stroke-width="3" stroke-linejoin="round" />
                                </svg> </a>
                            <div class="top-wrapper">
                                <a class="bt" href="https://order.fazolis.com/search" target="_blank"><span>Order
                                        Now</span></a>
                                <ul id="menu-footer-menu-1" class="">
                                    <li id="menu-item-1020624"
                                        class="menu-item menu-item-type-post_type menu-item-object-page menu-item-1020624">
                                        <a href="https://fazolis.com/menu/"><span>Menu</span><svg width="27"
                                                height="16" viewBox="0 0 27 16" fill="none"
                                                xmlns="http://www.w3.org/2000/svg">
                                                <path
                                                    d="M26.7071 8.70711C27.0976 8.31658 27.0976 7.68342 26.7071 7.2929L20.3431 0.928934C19.9526 0.53841 19.3195 0.538409 18.9289 0.928934C18.5384 1.31946 18.5384 1.95262 18.9289 2.34315L24.5858 8L18.9289 13.6569C18.5384 14.0474 18.5384 14.6805 18.9289 15.0711C19.3195 15.4616 19.9526 15.4616 20.3431 15.0711L26.7071 8.70711ZM-8.74228e-08 9L26 9L26 7L8.74228e-08 7L-8.74228e-08 9Z">
                                                </path>
                                            </svg></a>
                                    </li>
                                    <li id="menu-item-1022186"
                                        class="menu-item menu-item-type-post_type menu-item-object-page menu-item-1022186">
                                        <a href="https://fazolis.com/locations/"><span>Locations</span><svg
                                                width="27" height="16" viewBox="0 0 27 16" fill="none"
                                                xmlns="http://www.w3.org/2000/svg">
                                                <path
                                                    d="M26.7071 8.70711C27.0976 8.31658 27.0976 7.68342 26.7071 7.2929L20.3431 0.928934C19.9526 0.53841 19.3195 0.538409 18.9289 0.928934C18.5384 1.31946 18.5384 1.95262 18.9289 2.34315L24.5858 8L18.9289 13.6569C18.5384 14.0474 18.5384 14.6805 18.9289 15.0711C19.3195 15.4616 19.9526 15.4616 20.3431 15.0711L26.7071 8.70711ZM-8.74228e-08 9L26 9L26 7L8.74228e-08 7L-8.74228e-08 9Z">
                                                </path>
                                            </svg></a>
                                    </li>
                                    <li id="menu-item-1021739"
                                        class="menu-item menu-item-type-custom menu-item-object-custom menu-item-1021739">
                                        <a target="_blank" href="https://cater.fazolis.com/search"><span>Order
                                                Catering</span><svg width="27" height="16" viewBox="0 0 27 16"
                                                fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path
                                                    d="M26.7071 8.70711C27.0976 8.31658 27.0976 7.68342 26.7071 7.2929L20.3431 0.928934C19.9526 0.53841 19.3195 0.538409 18.9289 0.928934C18.5384 1.31946 18.5384 1.95262 18.9289 2.34315L24.5858 8L18.9289 13.6569C18.5384 14.0474 18.5384 14.6805 18.9289 15.0711C19.3195 15.4616 19.9526 15.4616 20.3431 15.0711L26.7071 8.70711ZM-8.74228e-08 9L26 9L26 7L8.74228e-08 7L-8.74228e-08 9Z">
                                                </path>
                                            </svg></a>
                                    </li>
                                    <li id="menu-item-1020626"
                                        class="menu-item menu-item-type-custom menu-item-object-custom menu-item-1020626">
                                        <a target="_blank"
                                            href="https://www.fatbrands.com/brand/fazolis/"><span>Franchise</span><svg
                                                width="27" height="16" viewBox="0 0 27 16" fill="none"
                                                xmlns="http://www.w3.org/2000/svg">
                                                <path
                                                    d="M26.7071 8.70711C27.0976 8.31658 27.0976 7.68342 26.7071 7.2929L20.3431 0.928934C19.9526 0.53841 19.3195 0.538409 18.9289 0.928934C18.5384 1.31946 18.5384 1.95262 18.9289 2.34315L24.5858 8L18.9289 13.6569C18.5384 14.0474 18.5384 14.6805 18.9289 15.0711C19.3195 15.4616 19.9526 15.4616 20.3431 15.0711L26.7071 8.70711ZM-8.74228e-08 9L26 9L26 7L8.74228e-08 7L-8.74228e-08 9Z">
                                                </path>
                                            </svg></a>
                                    </li>
                                    <li id="menu-item-1021121"
                                        class="hide-in-footer menu-item menu-item-type-post_type menu-item-object-page menu-item-1021121">
                                        <a href="https://fazolis.com/gift-cards/"><span>Gift Cards</span><svg
                                                width="27" height="16" viewBox="0 0 27 16" fill="none"
                                                xmlns="http://www.w3.org/2000/svg">
                                                <path
                                                    d="M26.7071 8.70711C27.0976 8.31658 27.0976 7.68342 26.7071 7.2929L20.3431 0.928934C19.9526 0.53841 19.3195 0.538409 18.9289 0.928934C18.5384 1.31946 18.5384 1.95262 18.9289 2.34315L24.5858 8L18.9289 13.6569C18.5384 14.0474 18.5384 14.6805 18.9289 15.0711C19.3195 15.4616 19.9526 15.4616 20.3431 15.0711L26.7071 8.70711ZM-8.74228e-08 9L26 9L26 7L8.74228e-08 7L-8.74228e-08 9Z">
                                                </path>
                                            </svg></a>
                                    </li>
                                    <li id="menu-item-1022259"
                                        class="menu-item menu-item-type-post_type menu-item-object-page menu-item-1022259">
                                        <a href="https://fazolis.com/rewards/"><span>Rewards</span><svg width="27"
                                                height="16" viewBox="0 0 27 16" fill="none"
                                                xmlns="http://www.w3.org/2000/svg">
                                                <path
                                                    d="M26.7071 8.70711C27.0976 8.31658 27.0976 7.68342 26.7071 7.2929L20.3431 0.928934C19.9526 0.53841 19.3195 0.538409 18.9289 0.928934C18.5384 1.31946 18.5384 1.95262 18.9289 2.34315L24.5858 8L18.9289 13.6569C18.5384 14.0474 18.5384 14.6805 18.9289 15.0711C19.3195 15.4616 19.9526 15.4616 20.3431 15.0711L26.7071 8.70711ZM-8.74228e-08 9L26 9L26 7L8.74228e-08 7L-8.74228e-08 9Z">
                                                </path>
                                            </svg></a>
                                    </li>
                                    <li id="menu-item-1020627"
                                        class="order-online-btn menu-item menu-item-type-custom menu-item-object-custom menu-item-1020627">
                                        <a target="_blank" href="https://order.fazolis.com/search"><span>Order
                                                Now</span><svg width="27" height="16" viewBox="0 0 27 16"
                                                fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path
                                                    d="M26.7071 8.70711C27.0976 8.31658 27.0976 7.68342 26.7071 7.2929L20.3431 0.928934C19.9526 0.53841 19.3195 0.538409 18.9289 0.928934C18.5384 1.31946 18.5384 1.95262 18.9289 2.34315L24.5858 8L18.9289 13.6569C18.5384 14.0474 18.5384 14.6805 18.9289 15.0711C19.3195 15.4616 19.9526 15.4616 20.3431 15.0711L26.7071 8.70711ZM-8.74228e-08 9L26 9L26 7L8.74228e-08 7L-8.74228e-08 9Z">
                                                </path>
                                            </svg></a>
                                    </li>
                                </ul>
                            </div>
                            <div class="middle-wrapper">
                                <h3>Our Company</h3>
                                <ul id="menu-our-company" class="">
                                    <li id="menu-item-1020628"
                                        class="menu-item menu-item-type-post_type menu-item-object-page menu-item-1020628">
                                        <a href="https://fazolis.com/our-story/">Our Story</a>
                                    </li>
                                    <li id="menu-item-1020633"
                                        class="menu-item menu-item-type-custom menu-item-object-custom menu-item-1020633">
                                        <a target="_blank"
                                            href="https://www.fatbrands.com/brand/fazolis/">Franchising</a>
                                    </li>
                                    <li id="menu-item-1022183"
                                        class="menu-item menu-item-type-post_type menu-item-object-page menu-item-1022183">
                                        <a href="https://fazolis.com/location-directory/">Location Directory</a>
                                    </li>
                                    <li id="menu-item-1022503"
                                        class="menu-item menu-item-type-custom menu-item-object-custom menu-item-1022503">
                                        <a target="_blank" href="https://fundraising.fazolis.com/">Fundraising</a>
                                    </li>
                                </ul>
                                <h3>Food</h3>
                                <ul id="menu-food" class="">
                                    <li id="menu-item-1021676"
                                        class="menu-item menu-item-type-post_type menu-item-object-page menu-item-1021676">
                                        <a href="https://fazolis.com/nutrition/">Nutrition &amp; Allergens</a>
                                    </li>
                                </ul>
                                <h3>Get in Touch</h3>
                                <ul id="menu-get-in-touch" class="">
                                    <li id="menu-item-1020874"
                                        class="menu-item menu-item-type-post_type menu-item-object-page menu-item-1020874">
                                        <a href="https://fazolis.com/careers/">Join Our Team</a>
                                    </li>
                                    <li id="menu-item-1020645"
                                        class="menu-item menu-item-type-post_type menu-item-object-page menu-item-1020645">
                                        <a href="https://fazolis.com/contact-us/">Contact Us</a>
                                    </li>
                                </ul>

                                <img class="side-menu-burger-1"
                                    src="https://fazolis.com/wp-content/uploads/sites/8/2024/03/Ellipse-1.png"
                                    alt="">
                                <img class="side-menu-burger-2"
                                    src="https://fazolis.com/wp-content/uploads/sites/8/2024/03/Pasta-Illustration.png"
                                    alt="">
                            </div>
                            <div class="bottom-wrapper">
                                <a class="bt" href="https://order.fazolis.com/search" target="_self">Order
                                    Now</a>
                                <div class="footer-socials">
                                    <ul>
                                        <li><a href="https://www.instagram.com/fazolisitalian/" target="_blank"><i
                                                    class="fa-classic fa-brands fa-instagram"
                                                    aria-hidden="true"></i><span class="screen-reader-text">Visit us
                                                    on Instagram</span></a>
                                        <li><a href="https://www.facebook.com/Fazolis" target="_blank"><i
                                                    class="fa-classic fa-brands fa-facebook-f"
                                                    aria-hidden="true"></i><span class="screen-reader-text">Visit us
                                                    on Facebook</span></a>
                                        <li><a href="https://www.tiktok.com/@fazolisitalian" target="_blank"><i
                                                    class="fa-classic fa-brands fa-tiktok"
                                                    aria-hidden="true"></i><span class="screen-reader-text">Visit us
                                                    on Tiktok</span></a>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </nav>
            </div>
        </header>

        <div id="fzls-confirm" class="fzls-confirm" hidden data-locations-url="https://fazolis.com/locations/">
            <div class="fzls-confirm__backdrop" data-fzls-confirm-dismiss></div>
            <div class="fzls-confirm__dialog" role="dialog" aria-modal="true" aria-labelledby="fzls-confirm-title"
                aria-describedby="fzls-confirm-support">
                <div class="fzls-confirm__head">
                    <div class="fzls-confirm__title-row">
                        <h2 id="fzls-confirm-title">Confirm your location</h2>
                        <button type="button" class="fzls-confirm__close" data-fzls-confirm-dismiss
                            aria-label="Close">
                            <svg preserveAspectRatio="none" overflow="visible" style="display: block;"
                                width="30" height="30" viewBox="0 0 30 30" fill="none"
                                xmlns="http://www.w3.org/2000/svg">
                                <g id="close">
                                    <path id="Vector"
                                        d="M15 16.5L8.53125 22.9688C8.32292 23.1771 8.07292 23.2812 7.78125 23.2812C7.48958 23.2812 7.23958 23.1771 7.03125 22.9688C6.82292 22.7604 6.71875 22.5104 6.71875 22.2188C6.71875 21.9271 6.82292 21.6771 7.03125 21.4687L13.5 15L7.03125 8.53125C6.82292 8.32292 6.71875 8.07292 6.71875 7.78125C6.71875 7.48958 6.82292 7.23958 7.03125 7.03125C7.23958 6.82292 7.48958 6.71875 7.78125 6.71875C8.07292 6.71875 8.32292 6.82292 8.53125 7.03125L15 13.5L21.4687 7.03125C21.6771 6.82292 21.9271 6.71875 22.2188 6.71875C22.5104 6.71875 22.7604 6.82292 22.9688 7.03125C23.1771 7.23958 23.2812 7.48958 23.2812 7.78125C23.2812 8.07292 23.1771 8.32292 22.9688 8.53125L16.5 15L22.9688 21.4687C23.1771 21.6771 23.2812 21.9271 23.2812 22.2188C23.2812 22.5104 23.1771 22.7604 22.9688 22.9688C22.7604 23.1771 22.5104 23.2812 22.2188 23.2812C21.9271 23.2812 21.6771 23.1771 21.4687 22.9688L15 16.5Z"
                                        fill="#2B5233" />
                                </g>
                            </svg>
                        </button>
                    </div>
                    <div class="fzls-confirm__rule"></div>
                </div>
                <div class="fzls-confirm__body">
                    <div class="fzls-confirm__copy">
                        <p class="fzls-confirm__lead">Youâ€™re about to order from:</p>
                        <p class="fzls-confirm__place" id="fzls-confirm-place"></p>
                        <p class="fzls-confirm__support" id="fzls-confirm-support">Please confirm your selected
                            restaurant</p>
                    </div>
                    <div class="fzls-confirm__actions">
                        <button type="button" class="fzls-confirm__switch" data-fzls-confirm-switch>Switch
                            location</button>
                        <button type="button" class="fzls-confirm__go" data-fzls-confirm-go>Confirm &amp;
                            Continue</button>
                    </div>
                </div>
            </div>
        </div>

        <div class="site-content-contain">
            <div id="content" class="site-content">
                <section class="page-section section-hero">
                    <div class="section-inner">
                        <div class="hero-wrapper-slide">
                            <div class="hero-wrapper has-mobile-image">
                                <picture class="image-background">
                                    <source media="(max-width: 480px)" srcset="">
                                    <source media="(min-width: 481px)" srcset="{{ getImageThumb($post->thumbnail) }}">
                                    <img class="image-cover" src="{{ getImageThumb($post->thumbnail) }}"
                                        alt="">
                                </picture>
                                <div class="container">
                                    <div class="hero-content">
                                        <div class="heading-content">
                                            <div class="heading-titles">
                                                <h1 class="hero-title">{{ $post->title }}</h1>

                                                <div class="hero-ctas">
                                                    <a class="bt" href="#" target="_blank">Order
                                                        Now</a>
                                                    <a class="bt bt-green" href="#g" target="_blank">Order
                                                        Catering</a>
                                                </div>
                                            </div>
                                        </div>

                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section class="page-section location-info">
                    <div class="section-inner">
                        <div class="container-medium">
                            {{-- <div class="breadcrumbs">
                                <nav class="breadcrumbs-nav" aria-label="Breadcrumb">
                                    <ol class="breadcrumbs-items">
                                        <li class="item">
                                            <a class="" href="https://fazolis.com/locations-directory">
                                                <span class="breadcrumbs-label">All Fazoli's Restaurants</span>
                                            </a>
                                        </li>
                                        <li class="item" aria-current="page">
                                            <span class="breadcrumbs-separator mx-2 text-sm">/</span>
                                            <a class="" href="https://fazolis.com/locations-directory?state=CA">
                                                <span class="breadcrumbs-label">CA</span>
                                            </a>
                                        </li>
                                        <li class="item" aria-current="page">
                                            <span class="breadcrumbs-separator mx-2 text-sm">/</span>
                                            <span class="tracking-wider font-normal">
                                                <span class="breadcrumbs-label">Norco</span>
                                            </span>
                                        </li>
                                    </ol>
                                </nav>
                            </div> --}}
                            <div class="row">

                                <div class="col-md-6 col-lg-4">
                                    <div class="contact-info">
                                        <div class="intro-heading">
                                            <h2 class="intro-title">Contact</h2>
                                        </div>
                                        <div class="location-meta-info">
                                            <p class="address">
                                                <svg width="48" height="49" viewBox="0 0 48 49"
                                                    fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <g id="Icons">
                                                        <path id="Vector"
                                                            d="M24 2.5C28.7739 2.5 33.3523 4.39642 36.7279 7.77208C40.1036 11.1477 42 15.7261 42 20.5C42 27.952 36.32 35.76 25.2 44.1C24.8538 44.3596 24.4327 44.5 24 44.5C23.5673 44.5 23.1462 44.3596 22.8 44.1C11.68 35.76 6 27.952 6 20.5C6 15.7261 7.89642 11.1477 11.2721 7.77208C14.6477 4.39642 19.2261 2.5 24 2.5ZM24 14.5C22.4087 14.5 20.8826 15.1321 19.7574 16.2574C18.6321 17.3826 18 18.9087 18 20.5C18 22.0913 18.6321 23.6174 19.7574 24.7426C20.8826 25.8679 22.4087 26.5 24 26.5C25.5913 26.5 27.1174 25.8679 28.2426 24.7426C29.3679 23.6174 30 22.0913 30 20.5C30 18.9087 29.3679 17.3826 28.2426 16.2574C27.1174 15.1321 25.5913 14.5 24 14.5Z"
                                                            fill="#E72E26" />
                                                    </g>
                                                </svg>
                                                {!! nl2br(e($postAddress ?: 'Address not available')) !!}
                                            </p>
                                            @if (!empty($post->phone))
                                                <p class="phone">
                                                <svg xmlns="http://www.w3.org/2000/svg" height="24" width="24"
                                                    viewBox="0 0 512 512"><!--!Font Awesome Free 6.5.2 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.-->
                                                    <path fill="#e72e26"
                                                        d="M164.9 24.6c-7.7-18.6-28-28.5-47.4-23.2l-88 24C12.1 30.2 0 46 0 64C0 311.4 200.6 512 448 512c18 0 33.8-12.1 38.6-29.5l24-88c5.3-19.4-4.6-39.7-23.2-47.4l-96-40c-16.3-6.8-35.2-2.1-46.3 11.6L304.7 368C234.3 334.7 177.3 277.7 144 207.3L193.3 167c13.7-11.2 18.4-30 11.6-46.3l-40-96z" />
                                                </svg>
                                                    <a href="tel:{{ preg_replace('/[^0-9+]/', '', $post->phone) }}">{{ $post->phone }}</a>
                                                </p>
                                            @endif
                                            <div class="cta-link">
                                                <a href="{{ $postMapLink }}" target="_blank" rel="noopener">Get Directions</a>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div class="col-md-6 col-lg-4">
                                    <div class="hours-info">
                                        <div class="intro-heading">
                                            <h2 class="intro-title">Hours</h2>
                                        </div>
                                        @if (!empty($timeSchedule))
                                            <ul class="hour-listing">
                                                @foreach ($timeSchedule as $schedule)
                                                    @php
                                                        $day = trim(strip_tags($schedule['day'] ?? ''));
                                                        $isToday = stripos($day, substr($todayName, 0, 3)) !== false;
                                                    @endphp
                                                    <li class="day-info{{ $isToday ? ' today' : '' }}">
                                                        <span class="weekday">{{ strtolower($day) }}</span>
                                                        <span class="hour">{{ trim(strip_tags($schedule['hours'] ?? '')) }}</span>
                                                    </li>
                                                @endforeach
                                            </ul>
                                        @else
                                            <p>Hours not available.</p>
                                        @endif
                                    </div>
                                </div>

                                <div class="col-lg-4">
                                    <div class="map-container">
                                        @if (!empty($post->iframe_map))
                                            {!! getIframeSrcFromString($post->iframe_map) !!}
                                        @else
                                            <div id="wpsl-base-gmap_0" class="wpsl-gmap-canvas"></div>
                                        @endif
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section id="" class="page-section section-image_content wow animated">

                    <div class="section-inner">

                        <div class="container">
                            <div class="section-row image-position-left image-size-default">
                                <div class="column-image">
                                    <div class="column-image-inner default">
                                        <img class="image-cover"
                                            src="https://fazolis.com/wp-content/uploads/sites/8/2026/01/256FZC-WEBSITE_LOCAL_500X500.webp"
                                            alt="">
                                        <div class="box-shadow"></div>
                                    </div>
                                </div>
                                <div class="column-content">

                                    <div class="column-title-wrapper">
                                        <h2 class="column-title">
                                            <span class="span-title">About Fazoli's</span>
                                            <span class="title-graphic">
                                                <span class="title-graphic-helper"></span>
                                                <span class="title-graphic-inner"></span>
                                            </span>
                                        </h2>
                                    </div>
                                    <div class="description">
                                        <p>Welcome to Fazoli&#8217;s Fast, Fresh, Italian restaurant in Norco, CA. At
                                            Fazoliâ€™s, weâ€™re inviting you to â€œBreak Breadsticks with Usâ€ as you enjoy our
                                            fast, fresh Italian dishes, handcrafted just for you. Weâ€™re more than just a
                                            pasta restaurant; weâ€™re your go-to spot for an Italian culinary experience.
                                            Our passion for hearty, value-packed dishes will leave you wanting seconds
                                            and craving our Signature, Unlimited Garlic Breadsticks.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section id="" class="page-section section-amenities_list wow animated">
                    <div class="section-inner background-graphics both wow animated">

                        <div class="container-medium">
                            <div class="listing-wrapper">
                                <div class="intro-heading align-heading-icon-middle wow animated">

                                    <div class="heading-content">
                                        <div class="heading-icon-group">
                                            <div class="heading-icon heading-icon-left icon-color-red">
                                            </div>
                                        </div>
                                        <div class="heading-titles title-graphic-">
                                            <h2 class="intro-title ">RESTAURANT AMENITIES</h2>
                                        </div>
                                        <div class="heading-icon-group">
                                            <div class="heading-icon heading-icon-right icon-color-red">
                                            </div>
                                        </div>
                                    </div>


                                </div>

                                <ul class="content-list">
                                    <li class="list-item">
                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <g id="iconamoon:check-bold">
                                                <rect width="16" height="16" rx="8" fill="#E72E26" />
                                                <path id="Vector" d="M12 6.05835L7.33333 11.0583L5 8.55835"
                                                    stroke="#F8EEDF" stroke-linecap="round"
                                                    stroke-linejoin="round" />
                                            </g>
                                        </svg>
                                        Catering
                                    </li>
                                    <li class="list-item">
                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <g id="iconamoon:check-bold">
                                                <rect width="16" height="16" rx="8" fill="#E72E26" />
                                                <path id="Vector" d="M12 6.05835L7.33333 11.0583L5 8.55835"
                                                    stroke="#F8EEDF" stroke-linecap="round"
                                                    stroke-linejoin="round" />
                                            </g>
                                        </svg>
                                        Drive-thru
                                    </li>
                                    <li class="list-item">
                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <g id="iconamoon:check-bold">
                                                <rect width="16" height="16" rx="8" fill="#E72E26" />
                                                <path id="Vector" d="M12 6.05835L7.33333 11.0583L5 8.55835"
                                                    stroke="#F8EEDF" stroke-linecap="round"
                                                    stroke-linejoin="round" />
                                            </g>
                                        </svg>
                                        Take-out
                                    </li>
                                    <li class="list-item">
                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <g id="iconamoon:check-bold">
                                                <rect width="16" height="16" rx="8" fill="#E72E26" />
                                                <path id="Vector" d="M12 6.05835L7.33333 11.0583L5 8.55835"
                                                    stroke="#F8EEDF" stroke-linecap="round"
                                                    stroke-linejoin="round" />
                                            </g>
                                        </svg>
                                        Gift Cards
                                    </li>
                                    <li class="list-item">
                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <g id="iconamoon:check-bold">
                                                <rect width="16" height="16" rx="8" fill="#E72E26" />
                                                <path id="Vector" d="M12 6.05835L7.33333 11.0583L5 8.55835"
                                                    stroke="#F8EEDF" stroke-linecap="round"
                                                    stroke-linejoin="round" />
                                            </g>
                                        </svg>
                                        Email Discount Club
                                    </li>
                                    <li class="list-item">
                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <g id="iconamoon:check-bold">
                                                <rect width="16" height="16" rx="8" fill="#E72E26" />
                                                <path id="Vector" d="M12 6.05835L7.33333 11.0583L5 8.55835"
                                                    stroke="#F8EEDF" stroke-linecap="round"
                                                    stroke-linejoin="round" />
                                            </g>
                                        </svg>
                                        Vegetarian Options
                                    </li>
                                    <li class="list-item">
                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <g id="iconamoon:check-bold">
                                                <rect width="16" height="16" rx="8" fill="#E72E26" />
                                                <path id="Vector" d="M12 6.05835L7.33333 11.0583L5 8.55835"
                                                    stroke="#F8EEDF" stroke-linecap="round"
                                                    stroke-linejoin="round" />
                                            </g>
                                        </svg>
                                        Employment Opportunities
                                    </li>
                                    <li class="list-item">
                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <g id="iconamoon:check-bold">
                                                <rect width="16" height="16" rx="8" fill="#E72E26" />
                                                <path id="Vector" d="M12 6.05835L7.33333 11.0583L5 8.55835"
                                                    stroke="#F8EEDF" stroke-linecap="round"
                                                    stroke-linejoin="round" />
                                            </g>
                                        </svg>
                                        Kid's Night
                                    </li>
                                    <li class="list-item">
                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <g id="iconamoon:check-bold">
                                                <rect width="16" height="16" rx="8" fill="#E72E26" />
                                                <path id="Vector" d="M12 6.05835L7.33333 11.0583L5 8.55835"
                                                    stroke="#F8EEDF" stroke-linecap="round"
                                                    stroke-linejoin="round" />
                                            </g>
                                        </svg>
                                        Kid's Menu
                                    </li>
                                    <li class="list-item">
                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <g id="iconamoon:check-bold">
                                                <rect width="16" height="16" rx="8" fill="#E72E26" />
                                                <path id="Vector" d="M12 6.05835L7.33333 11.0583L5 8.55835"
                                                    stroke="#F8EEDF" stroke-linecap="round"
                                                    stroke-linejoin="round" />
                                            </g>
                                        </svg>
                                        Lunch Special
                                    </li>
                                    <li class="list-item">
                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <g id="iconamoon:check-bold">
                                                <rect width="16" height="16" rx="8" fill="#E72E26" />
                                                <path id="Vector" d="M12 6.05835L7.33333 11.0583L5 8.55835"
                                                    stroke="#F8EEDF" stroke-linecap="round"
                                                    stroke-linejoin="round" />
                                            </g>
                                        </svg>
                                        Handicap Accessible
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                <section id="" class="page-section section-gallery wow animated">

                    <div class="section-inner wow animated">
                        <div class="container-medium">
                            <div class="intro-heading align-heading-icon-middle wow animated">

                                <div class="heading-content">
                                    <div class="heading-icon-group">
                                        <div class="heading-icon heading-icon-left icon-color-red">
                                        </div>
                                    </div>
                                    <div class="heading-titles title-graphic-">
                                        <h2 class="intro-title ">Our Feed</h2>
                                    </div>
                                    <div class="heading-icon-group">
                                        <div class="heading-icon heading-icon-right icon-color-red">
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div class="embeded-gallery">
                                <div class="embedsocial-hashtag" data-ref="1ba89b6723ea00a5bf03cc08e6e189a1751785ba">
                                </div>

                            </div>

                            <div class="footer-socials">
                                <div class="socials">
                                    <ul>
                                        <li><a href="https://www.instagram.com/fazolisitalian/" target="_blank"><i
                                                    class="fa-classic fa-brands fa-instagram"
                                                    aria-hidden="true"></i><span class="screen-reader-text">Visit us
                                                    on Instagram</span></a>
                                        <li><a href="https://www.facebook.com/Fazolis" target="_blank"><i
                                                    class="fa-classic fa-brands fa-facebook-f"
                                                    aria-hidden="true"></i><span class="screen-reader-text">Visit us
                                                    on Facebook</span></a>
                                        <li><a href="https://www.tiktok.com/@fazolisitalian" target="_blank"><i
                                                    class="fa-classic fa-brands fa-tiktok"
                                                    aria-hidden="true"></i><span class="screen-reader-text">Visit us
                                                    on Tiktok</span></a>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>


            </div><!-- #content -->
        </div><!-- .site-content-contain -->
        <footer id="footer" class="site-footer" role="contentinfo">

            <div class="container-medium">
                <div class="footer-wrapper">
                    <div class="footer-logo">
                        <a href="https://fazolis.com" class="footer-logo" role="navigation" aria-label="Homepage">
                            <img src="https://fazolis.com/wp-content/uploads/sites/8/2024/02/Logo.svg" alt="">
                        </a>
                    </div>
                    <div class="footer-menu">
                        <div class="menu-list-wrapper">
                            <div class="menu-column">
                                <ul id="menu-footer-menu-2" class="">
                                    <li
                                        class="menu-item menu-item-type-post_type menu-item-object-page menu-item-1020624">
                                        <a href="https://fazolis.com/menu/">Menu</a>
                                    </li>
                                    <li
                                        class="menu-item menu-item-type-post_type menu-item-object-page menu-item-1022186">
                                        <a href="https://fazolis.com/locations/">Locations</a>
                                    </li>
                                    <li
                                        class="menu-item menu-item-type-custom menu-item-object-custom menu-item-1021739">
                                        <a target="_blank" href="https://cater.fazolis.com/search">Order Catering</a>
                                    </li>
                                    <li
                                        class="menu-item menu-item-type-custom menu-item-object-custom menu-item-1020626">
                                        <a target="_blank"
                                            href="https://www.fatbrands.com/brand/fazolis/">Franchise</a>
                                    </li>
                                    <li
                                        class="hide-in-footer menu-item menu-item-type-post_type menu-item-object-page menu-item-1021121">
                                        <a href="https://fazolis.com/gift-cards/">Gift Cards</a>
                                    </li>
                                    <li
                                        class="menu-item menu-item-type-post_type menu-item-object-page menu-item-1022259">
                                        <a href="https://fazolis.com/rewards/">Rewards</a>
                                    </li>
                                    <li
                                        class="order-online-btn menu-item menu-item-type-custom menu-item-object-custom menu-item-1020627">
                                        <a target="_blank" href="https://order.fazolis.com/search">Order Now</a>
                                    </li>
                                </ul>
                            </div>
                            <div class="menu-column">
                                <h3>Our Company</h3>
                                <ul id="menu-our-company-1" class="">
                                    <li
                                        class="menu-item menu-item-type-post_type menu-item-object-page menu-item-1020628">
                                        <a href="https://fazolis.com/our-story/">Our Story</a>
                                    </li>
                                    <li
                                        class="menu-item menu-item-type-custom menu-item-object-custom menu-item-1020633">
                                        <a target="_blank"
                                            href="https://www.fatbrands.com/brand/fazolis/">Franchising</a>
                                    </li>
                                    <li
                                        class="menu-item menu-item-type-post_type menu-item-object-page menu-item-1022183">
                                        <a href="https://fazolis.com/location-directory/">Location Directory</a>
                                    </li>
                                    <li
                                        class="menu-item menu-item-type-custom menu-item-object-custom menu-item-1022503">
                                        <a target="_blank" href="https://fundraising.fazolis.com/">Fundraising</a>
                                    </li>
                                </ul>
                            </div>
                            <div class="menu-column">
                                <h3>Food</h3>
                                <ul id="menu-food-1" class="">
                                    <li
                                        class="menu-item menu-item-type-post_type menu-item-object-page menu-item-1021676">
                                        <a href="https://fazolis.com/nutrition/">Nutrition &amp; Allergens</a>
                                    </li>
                                </ul>
                            </div>
                            <div class="menu-column">
                                <h3>Get in Touch</h3>
                                <ul id="menu-get-in-touch-1" class="">
                                    <li
                                        class="menu-item menu-item-type-post_type menu-item-object-page menu-item-1020874">
                                        <a href="https://fazolis.com/careers/">Join Our Team</a>
                                    </li>
                                    <li
                                        class="menu-item menu-item-type-post_type menu-item-object-page menu-item-1020645">
                                        <a href="https://fazolis.com/contact-us/">Contact Us</a>
                                    </li>
                                </ul>
                                <div class="footer-socials desktop-socials">
                                    <ul>
                                        <li><a href="https://www.instagram.com/fazolisitalian/" target="_blank"><i
                                                    class="fa-classic fa-brands fa-instagram"
                                                    aria-hidden="true"></i><span class="screen-reader-text">Visit us
                                                    on Instagram</span></a>
                                        <li><a href="https://www.facebook.com/Fazolis" target="_blank"><i
                                                    class="fa-classic fa-brands fa-facebook-f"
                                                    aria-hidden="true"></i><span class="screen-reader-text">Visit us
                                                    on Facebook</span></a>
                                        <li><a href="https://www.tiktok.com/@fazolisitalian" target="_blank"><i
                                                    class="fa-classic fa-brands fa-tiktok"
                                                    aria-hidden="true"></i><span class="screen-reader-text">Visit us
                                                    on Tiktok</span></a>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <div class="menu-column mobile-socials-column">
                                <h3>Connect</h3>
                                <div class="footer-socials">
                                    <ul>
                                        <li><a href="https://www.instagram.com/fazolisitalian/" target="_blank"><i
                                                    class="fa-classic fa-brands fa-instagram"
                                                    aria-hidden="true"></i><span class="screen-reader-text">Visit us
                                                    on Instagram</span></a>
                                        <li><a href="https://www.facebook.com/Fazolis" target="_blank"><i
                                                    class="fa-classic fa-brands fa-facebook-f"
                                                    aria-hidden="true"></i><span class="screen-reader-text">Visit us
                                                    on Facebook</span></a>
                                        <li><a href="https://www.tiktok.com/@fazolisitalian" target="_blank"><i
                                                    class="fa-classic fa-brands fa-tiktok"
                                                    aria-hidden="true"></i><span class="screen-reader-text">Visit us
                                                    on Tiktok</span></a>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="footer-links">
                <div class="container-medium">
                    <ul id="menu-footer-links" class="">
                        <li id="menu-item-1020650"
                            class="menu-item menu-item-type-post_type menu-item-object-page menu-item-1020650"><a
                                href="https://fazolis.com/accesibility/">Accessibility</a></li>
                        <li id="menu-item-214"
                            class="menu-item menu-item-type-post_type menu-item-object-page menu-item-privacy-policy menu-item-214">
                            <a rel="privacy-policy" href="https://fazolis.com/privacy-policy/">Privacy terms</a>
                        </li>
                        <li id="menu-item-1021304"
                            class="menu-item menu-item-type-post_type menu-item-object-page menu-item-1021304"><a
                                href="https://fazolis.com/terms-conditions/">Terms &amp; Conditions</a></li>
                        <li id="menu-item-1022260"
                            class="menu-item menu-item-type-post_type menu-item-object-page menu-item-1022260"><a
                                href="https://fazolis.com/rewards-terms/">Rewards Terms and Conditions</a></li>
                    </ul>
                </div>
            </div>
            <div class="footer-copyrights">
                &copy; Fazoli's<sup>Â®ï¸</sup> 2026 </div>
        </footer><!-- #colophon -->
    </div><!-- #page -->

    <script type="speculationrules">
{"prefetch":[{"source":"document","where":{"and":[{"href_matches":"/*"},{"not":{"href_matches":["/wp-*.php","/wp-admin/*","/wp-content/uploads/sites/8/*","/wp-content/*","/wp-content/plugins/*","/wp-content/themes/fatburger-fzls/*","/wp-content/themes/fatburger/*","/*\\?(.+)"]}},{"not":{"selector_matches":"a[rel~=\"nofollow\"]"}},{"not":{"selector_matches":".no-prefetch, .no-prefetch a"}}]},"eagerness":"conservative"}]}
</script>
    <script id="wpsl-cpt-info-window-template" type="text/template">
    <div class="wpsl-info-window">
		<p>
			<strong><%= store %></strong>
			<span class="add"><%= address %></span>
			<% if ( address2 ) { %>
			<span><%= address2 %></span>
			<% } %>
			<span><% if ( city ) { %><%= city %><% } %>, <% if ( state ) { %><%= state %><% } %> <% if ( zip ) { %><%= zip %><% } %></span>
		</p>
		<div class="wpsl-info-actions">
		<a class="wpsl-directions" target="_blank" href="<%= direction_url %>">Directions</a>
		</div>
	</div>
</script>
    <script id="pace-js" src="https://fazolis.com/wp-content/themes/fatburger/assets/js/pace.js"></script>
    <script id="wow-js" src="https://fazolis.com/wp-content/themes/fatburger/assets/js/wow.min.js"></script>
    <script id="slick-js" src="https://fazolis.com/wp-content/themes/fatburger/assets/js/slick.min.js"></script>
    <script id="fancybox-js" src="https://fazolis.com/wp-content/themes/fatburger/assets/js/fancybox.umd.js"></script>
    <script id="accessibility-js" src="https://fazolis.com/wp-content/themes/fatburger/assets/js/accessibility.js"></script>
    <script id="more-menu-js" src="https://fazolis.com/wp-content/themes/fatburger/assets/js/more-menu.js"></script>
    <script id="menu-js" src="https://fazolis.com/wp-content/themes/fatburger/assets/js/menu.js"></script>
    <script id="scripts-js" src="https://fazolis.com/wp-content/themes/fatburger/assets/js/scripts.js"></script>
    <script id="menu-listing-categories-scroll-js-js"
        src="https://fazolis.com/wp-content/themes/fatburger-fzls/assets/js/menu-listing-categories-scroll.js?ver=7.1.5">
    </script>
    <script id="matchHeight-js-js"
        src="https://fazolis.com/wp-content/themes/fatburger-fzls/assets/js/jquery.matchHeight-min.js?ver=7.1.5"></script>
    <script id="nouislider-js"
        src="https://fazolis.com/wp-content/themes/fatburger-fzls/assets/js/nouislider.min.js?ver=7.1.5"></script>
    <script id="theme-child-js-js"
        src="https://fazolis.com/wp-content/themes/fatburger-fzls/assets/js/scripts.js?ver=7.1.5"></script>
    <script id="locations-nearby-js"
        src="https://fazolis.com/wp-content/themes/fatburger-fzls/assets/js/locations-nearby.js?ver=7.1.5"></script>

    <script id="fzls-header-ordering-js"
        src="https://fazolis.com/wp-content/themes/fatburger-fzls/assets/js/header-ordering.js?ver=1.1.4"></script>
    <script id="locations-autocomplete-js"
        src="https://fazolis.com/wp-content/themes/fatburger-fzls/assets/js/locations-autocomplete.js?ver=7.1.5"></script>
    <script id="locations-google-js"
        src="https://maps.googleapis.com/maps/api/js?key=AIzaSyCj7HYJIVLuYc_ZQQenz8JNNyjl2O9jg7I&#038;callback=initAutocomplete&#038;libraries=places&#038;v=weekly&#038;ver=7.1.5">
    </script>

    <script id="wpsl-js-js" src="https://fazolis.com/wp-content/plugins/wp-store-locator/js/wpsl-gmap.min.js?ver=2.2.261">
    </script>
    <script id="wpsl-gmap-js"
        src="https://maps.google.com/maps/api/js?language=en&#038;region=us&#038;key=AIzaSyCj7HYJIVLuYc_ZQQenz8JNNyjl2O9jg7I&#038;v=quarterly&#038;callback=wpslCallback">
    </script>
    <script id="underscore-js" src="https://fazolis.com/wp-includes/js/underscore.min.js?ver=1.13.8"></script>
    <script id="wp-emoji-settings" type="application/json">
{"baseUrl":"https://s.w.org/images/core/emoji/17.0.2/72x72/","ext":".png","svgUrl":"https://s.w.org/images/core/emoji/17.0.2/svg/","svgExt":".svg","source":{"concatemoji":"https://fazolis.com/wp-includes/js/wp-emoji-release.min.js?ver=7.1.5"}}
</script>

</body>

</html>

