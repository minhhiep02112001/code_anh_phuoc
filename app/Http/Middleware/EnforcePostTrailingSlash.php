<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class EnforcePostTrailingSlash
{
    /**
     * Canonical: trang chủ `/`, brand/post `/{slug}/` (301 nếu thiếu slash cuối).
     */
    public function handle(Request $request, Closure $next)
    {
        if (! in_array($request->method(), ['GET', 'HEAD'], true)) {
            return $next($request);
        }

        if ($request->is('admin', 'admin/*', 'filemanager', 'filemanager/*')) {
            return $next($request);
        }

        $uri = $request->getRequestUri();
        $pathOnly = strtok($uri, '?') ?: $uri;
        $suffix = $request->getQueryString();
        $queryPart = $suffix ? '?' . $suffix : '';

        if ($request->is('/')) {
            if ($pathOnly === '') {
                return redirect()->to('/' . $queryPart, 301);
            }

            return $next($request);
        }

        $path = $request->path();
        if ($path !== '' && preg_match('#^[a-z0-9-_]+$#', $path) && ! str_ends_with($pathOnly, '/')) {
            return redirect()->to($pathOnly . '/' . $queryPart, 301);
        }

        return $next($request);
    }
}