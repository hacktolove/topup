<?php

namespace Database\Seeders;

use App\Models\Slide;
use Illuminate\Database\Seeder;

class SlideSeeder extends Seeder
{
    public function run(): void
    {
        $slides = [
            [
                'title' => 'Instant Game Top-Ups',
                'subtitle' => 'PUBG, Free Fire, MLBB & more — delivered in seconds',
                'background' => 'linear-gradient(135deg, #4a1580, #7c3aed, #5b21b6)',
                'order' => 0,
                'is_active' => true,
            ],
            [
                'title' => 'Digital Gift Cards',
                'subtitle' => 'PlayStation, Xbox, Steam & iTunes — instant codes',
                'background' => 'linear-gradient(135deg, #003087, #0070cc, #00b4d8)',
                'order' => 1,
                'is_active' => true,
            ],
            [
                'title' => 'Secure Checkout',
                'subtitle' => 'Pay with wallet balance or bank transfer',
                'background' => 'linear-gradient(135deg, #0a4d2f, #059669, #10b981)',
                'order' => 2,
                'is_active' => true,
            ],
        ];

        foreach ($slides as $slide) {
            Slide::firstOrCreate(
                ['title' => $slide['title']],
                $slide
            );
        }
    }
}
