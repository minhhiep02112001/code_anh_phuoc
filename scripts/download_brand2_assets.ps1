$ErrorActionPreference = 'Stop'
$root = Join-Path $PSScriptRoot '..\public\brand_2'
$base = 'https://fazolis.com'

$map = @{
    'css/wpsl-styles.min.css' = '/wp-content/plugins/wp-store-locator/css/styles.min.css'
    'css/bootstrap-reboot.min.css' = '/wp-content/themes/fatburger/assets/css/bootstrap-reboot.min.css'
    'css/bootstrap-grid.min.css' = '/wp-content/themes/fatburger/assets/css/bootstrap-grid.min.css'
    'css/slick.css' = '/wp-content/themes/fatburger/assets/css/slick.css'
    'css/fancybox.css' = '/wp-content/themes/fatburger/assets/css/fancybox.css'
    'css/style-less.css' = '/wp-content/uploads/wp-less/fatburger/assets/less/style-9f7a63b164.css'
    'css/style.css' = '/wp-content/themes/fatburger/assets/css/style.css'
    'css/nouislider.min.css' = '/wp-content/themes/fatburger-fzls/assets/css/nouislider.min.css'
    'css/fzls-styles.css' = '/wp-content/uploads/wp-less/fatburger-fzls/assets/less/styles-7c0913bebb.css'
    'js/jquery.min.js' = '/wp-includes/js/jquery/jquery.min.js'
    'js/jquery-migrate.min.js' = '/wp-includes/js/jquery/jquery-migrate.min.js'
    'js/wpso-front-scripts.js' = '/wp-content/plugins/wp-sort-order/js/front-scripts.js'
    'js/pace.js' = '/wp-content/themes/fatburger/assets/js/pace.js'
    'js/wow.min.js' = '/wp-content/themes/fatburger/assets/js/wow.min.js'
    'js/slick.min.js' = '/wp-content/themes/fatburger/assets/js/slick.min.js'
    'js/fancybox.umd.js' = '/wp-content/themes/fatburger/assets/js/fancybox.umd.js'
    'js/accessibility.js' = '/wp-content/themes/fatburger/assets/js/accessibility.js'
    'js/more-menu.js' = '/wp-content/themes/fatburger/assets/js/more-menu.js'
    'js/menu.js' = '/wp-content/themes/fatburger/assets/js/menu.js'
    'js/theme-scripts.js' = '/wp-content/themes/fatburger/assets/js/scripts.js'
    'js/menu-listing-categories-scroll.js' = '/wp-content/themes/fatburger-fzls/assets/js/menu-listing-categories-scroll.js'
    'js/jquery.matchHeight-min.js' = '/wp-content/themes/fatburger-fzls/assets/js/jquery.matchHeight-min.js'
    'js/nouislider.min.js' = '/wp-content/themes/fatburger-fzls/assets/js/nouislider.min.js'
    'js/fzls-scripts.js' = '/wp-content/themes/fatburger-fzls/assets/js/scripts.js'
    'js/locations-nearby.js' = '/wp-content/themes/fatburger-fzls/assets/js/locations-nearby.js'
    'js/header-ordering.js' = '/wp-content/themes/fatburger-fzls/assets/js/header-ordering.js'
    'js/locations-autocomplete.js' = '/wp-content/themes/fatburger-fzls/assets/js/locations-autocomplete.js'
    'js/wpsl-gmap.min.js' = '/wp-content/plugins/wp-store-locator/js/wpsl-gmap.min.js'
    'js/underscore.min.js' = '/wp-includes/js/underscore.min.js'
    'img/favicon-5.png' = '/wp-content/uploads/sites/8/2024/02/favicon-5.png'
    'img/Logo.svg' = '/wp-content/uploads/sites/8/2024/02/Logo.svg'
    'img/Ellipse-1.png' = '/wp-content/uploads/sites/8/2024/03/Ellipse-1.png'
    'img/Pasta-Illustration.png' = '/wp-content/uploads/sites/8/2024/03/Pasta-Illustration.png'
    'img/256FZC-WEBSITE_LOCAL_500X500.webp' = '/wp-content/uploads/sites/8/2026/01/256FZC-WEBSITE_LOCAL_500X500.webp'
    'img/wpsl-markers/map-pin@2x.png' = '/wp-content/themes/fatburger-fzls/assets/images/wpsl-markers/map-pin@2x.png'
}

foreach ($rel in $map.Keys) {
    $dest = Join-Path $root $rel
    $dir = Split-Path $dest -Parent
    if (-not (Test-Path $dir)) {
        New-Item -ItemType Directory -Path $dir -Force | Out-Null
    }
    $url = $base + $map[$rel]
    Write-Host "GET $url"
    Invoke-WebRequest -Uri $url -OutFile $dest -UseBasicParsing
}

$textGlobs = @('*.css', '*.js')
foreach ($pattern in $textGlobs) {
    Get-ChildItem -Path $root -Recurse -Filter $pattern | ForEach-Object {
        $content = [IO.File]::ReadAllText($_.FullName)
        $updated = $content `
            -replace 'https://fazolis\.com/wp-content/themes/fatburger-fzls/assets/images/wpsl-markers/', '/brand_2/img/wpsl-markers/' `
            -replace 'https://fazolis\.com/wp-content/plugins/wp-store-locator/', '/brand_2/vendor/wpsl/' `
            -replace 'https://fazolis\.com/wp-content/themes/fatburger-fzls/', '/brand_2/vendor/fzls/' `
            -replace 'https://fazolis\.com/wp-content/themes/fatburger/', '/brand_2/vendor/fatburger/' `
            -replace 'https://fazolis\.com/wp-content/uploads/', '/brand_2/img/uploads/' `
            -replace 'https://fazolis\.com', ''
        if ($updated -ne $content) {
            [IO.File]::WriteAllText($_.FullName, $updated)
        }
    }
}

Write-Host "Done. Files in $root"