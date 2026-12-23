<?php

namespace App\Routing;

/**
 * @mixin \Illuminate\Routing\UrlGenerator
 */
class TrailingSlashUrlGenerator
{
    public function __construct(private object $url)
    {
    }

    public function route($name, $parameters = [], $absolute = true): string
    {
        $generated = $this->url->route($name, $parameters, $absolute);

        if ($name === 'post') {
            return rtrim($generated, '/') . '/';
        }

        return $generated;
    }

    public function __call(string $method, array $arguments): mixed
    {
        return $this->url->{$method}(...$arguments);
    }
}