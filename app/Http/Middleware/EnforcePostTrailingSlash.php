<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class EnforcePostTrailingSlash
{
    /**
     * Canonical URL cho brand/post: /{slug}/ (301 nếu thiếu slash cuối).
     */
    public function handle(Request $request, Closure $next)
    {
        if (in_array($request->method(), ['GET', 'HEAD'], true) && ! $request->is('/')) {
            $path = $request->path();

            if ($path !== '' && preg_match('#^[a-z0-9-_]+$#', $path)) {
                $uri = $request->getRequestUri();
                $pathOnly = strtok($uri, '?') ?: $uri;

                if (! str_ends_with($pathOnly, '/')) {
                    $suffix = $request->getQueryString();
                    $target = $pathOnly . '/' . ($suffix ? '?' . $suffix : '');

                    return redirect()->to($target, 301);
                }
            }
        }

        return $next($request);
    }
}