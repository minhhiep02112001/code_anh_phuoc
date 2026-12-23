<?php

namespace App\Routing;

use Illuminate\Routing\UrlGenerator;

class TrailingSlashUrlGenerator extends UrlGenerator
{
    public function route($name, $parameters = [], $absolute = true)
    {
        $generated = parent::route($name, $parameters, $absolute);

        if (in_array($name, ['post', 'homepage'], true)) {
            return rtrim($generated, '/') . '/';
        }

        return $generated;
    }
}