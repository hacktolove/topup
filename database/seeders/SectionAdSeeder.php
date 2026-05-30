<?php

namespace Database\Seeders;

use App\Models\SectionAd;
use Illuminate\Database\Seeder;

class SectionAdSeeder extends Seeder
{
    public function run(): void
    {
        $ads = [
            [
                'section_key' => 'games',
                'title' => 'Flash Sale — Game Top-Ups',
                'subtitle' => 'Up to 15% off PUBG & Free Fire this week',
                'background' => 'linear-gradient(135deg, #4a1580, #7c3aed)',
                'emoji' => '⚡',
                'link_url' => '/shop?category=games',
                'order' => 0,
            ],
            [
                'section_key' => 'giftcards',
                'title' => 'Gift Cards Bundle',
                'subtitle' => 'Steam & PlayStation — instant digital codes',
                'background' => 'linear-gradient(135deg, #003087, #0070cc)',
                'emoji' => '🎁',
                'link_url' => '/shop?category=giftcards',
                'order' => 1,
            ],
            [
                'section_key' => 'subscriptions',
                'title' => 'Premium Subscriptions',
                'subtitle' => 'ChatGPT, Netflix & more — activate in minutes',
                'background' => 'linear-gradient(135deg, #0a4d2f, #10b981)',
                'emoji' => '✨',
                'link_url' => '/shop?category=subscriptions',
                'order' => 2,
            ],
        ];

        foreach ($ads as $ad) {
            SectionAd::firstOrCreate(
                ['section_key' => $ad['section_key'], 'title' => $ad['title']],
                array_merge($ad, ['is_active' => true])
            );
        }
    }
}
