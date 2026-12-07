<?php

namespace App\Console\Commands;

use App\Models\About;
use App\Models\Category;
use App\Models\Comment;
use App\Models\Crawler;
use App\Models\Language;
use App\Models\Media;
use App\Models\Menu;
use App\Models\Post;
use App\Models\Product;
use App\Models\Tag;
use App\Services\GeminiService;
use Carbon\Carbon;
use GuzzleHttp\Client;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use OpenAI\Laravel\Facades\OpenAI;
use Str;

class ConvertData extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'convert:data {--function=}';
    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Command description';

    public function __construct()
    {
        parent::__construct();
    }

    /**
     * Execute the console command.
     *
     * @return int
     */
    public function handle()
    {
        $function = $this->option('function');
        $this->$function();
    }

    // php artisan convert:data --function=updatePost
    public function updatePost()
    {
        $datas = Crawler::where(['is_status' => 1])->get();
        
        foreach ($datas as $data) {
            echo "\n\n Start: {$data->key_word}";
            $data->slug = \Str::slug($data->key_word);
            $post = Post::firstOrCreate(['slug' => $data->slug], [
                'title' => mb_convert_case($data->key_word, MB_CASE_TITLE, 'UTF-8'),
                'slug' => $data->slug
            ]);

            $data_update = [
                'is_thumbnail' => 1,
            ];

            $thumnail_post = str_replace(['storage', '//'], '', trim($post->thumbnail ?? '', '/'));

            if ((empty($thumnail_post) || !Storage::disk('public')->exists($thumnail_post)) && !empty($data->thumbnail)) { // download_image
                $thumb = strtok($data->thumbnail, '=') . '=s1200';
                $data_update['thumbnail'] = saveImageUrlStorage($thumb, "photos/thumbnails/restaurants/{$post->slug}",   "thumbnail.jpg");
                $thumnail_post = str_replace(['storage', '//'], '', trim($data_update['thumbnail'], '/'));
            }

            if (Storage::disk('public')->exists($thumnail_post)) {
                $size = @getimagesize(Storage::disk('public')->path($thumnail_post));
                if ($size) {
                    [$w, $h] = $size;
                    $data_update['is_thumbnail'] = ($h >= $w) ? 1 : 0;
                }
            }

            // downloadFile

            Media::where('crawler_id', $data->id)->update([
                'post_id' => $post->id
            ]);

            About::where('crawler_id', $data->id)->update([
                'relate_id' => $post->id
            ]);

            Product::where('crawler_id', $data->id)->update([
                'relate_id' => $post->id
            ]);

            Comment::where('crawler_id', $data->id)->update([
                'data_id' => $post->id
            ]);

            if (!empty($data->time_open)) {
                $data_update['time_open']  = convertTimeOpen($data->time_open);
            }

            if (!empty($data->address)) {
                $_address = str_replace(['Address:', '\u{A0}', ':'], '', $data->address);
                $data_update['address'] = trim(str_replace('  ', ' ', $_address));
            }

            if (!empty($data->google_review)) {
                $data_update['review_google'] = trim(str_replace(['avis Google', ' ', '\u{A0}',], '', $data->google_review));
                $data_update['review_google'] = (int) $data_update['review_google'];
            }

            if (!empty($data->phone)) {
                $data_update['phone'] = str_replace(['Phone: ', ':', '\u{A0}',], '', $data->phone);
                $data_update['phone'] = trim(str_replace('  ', ' ', $data_update['phone']));
            }

            if (!empty($data->link_google_map)) {
                $data_update['link_map'] =  $data->link_google_map;
            }

            if (!empty($data->iframe_map)) {
                $data_update['iframe_map'] =  $data->iframe_map;
            }

            if (!empty($data_update)) {
                DB::table('st_post')->where('id', $post->id)->update($data_update);
                Crawler::where('id', $data->id)->update(['relate_id' => $post->id,  'is_status' => 2]);
                $this->convert_images($post->id);
                echo "\n Done {$post->id} status {$post->is_status}";
            }
        }
        die("Done All");
    }
    // php artisan convert:data --function=convert_images
    public function convert_images($post_id)
    {
        $datas = Media::where('post_id', $post_id)->where('is_crawler', 0)->whereNotNull('crawler_href')->get();
        $post = Post::find($post_id);
        foreach ($datas as $k => $item) {
            $thumb =  $this->resizeGoogleImageUrl($item->crawler_href);

            if (!empty($thumb)) {
                $path = saveImageUrlStorage($thumb, "photos/images/{$post->slug}", "{$item->type}-{$item->id}.jpg");
               dd($path, $thumb);
                if (empty($path)) {
                    DB::table('st_post_images')->where('id', $item->id)->delete();
                    continue;
                }
                $thumbnail = str_replace(['storage', '//'], '', trim($path, '/'));
                if (Storage::disk('public')->exists($thumbnail)) {
                    $dataUpdate = ['is_crawler' => 1, 'thumbnail' => "/{$path}", 'position' => $k];
                } else {
                    $dataUpdate = ['is_crawler' => 2, 'position' => $k];
                }
                DB::table('st_post_images')->where('id', $item->id)->update($dataUpdate);
                echo "\n Done {$item->id} {$path}";
            }

            echo "\n Done  Post_id {$post_id}";
        }
    }
    private function resizeGoogleImageUrl(string $url, int $size = 1000): string
    {
        $url = preg_replace('/=.*/', "=s{$size}", $url);
        return $url;
    }
}
