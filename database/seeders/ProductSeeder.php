<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Get category IDs
        $gamesCategory = Category::where('slug', 'games')->first();
        $giftcardsCategory = Category::where('slug', 'giftcards')->first();
        $subscriptionsCategory = Category::where('slug', 'subscriptions')->first();

        if (!$gamesCategory || !$giftcardsCategory || !$subscriptionsCategory) {
            $this->command->error('Categories not found. Please run CategorySeeder first.');
            return;
        }

        $products = [
            // Games
            [
                'id' => 'pubg',
                'name' => 'PUBG Mobile',
                'category_id' => $gamesCategory->id,
                'price' => 0.99,
                'description' => 'Top up your PUBG Mobile UC instantly. Enter your Player ID to get started.',
                'image' => 'products/pubg.jpg',
                'stock' => 999,
                'active' => true,
                'emoji' => '🎮',
                'gradient_from' => '#1e3a5f',
                'gradient_to' => '#0f6b8a',
                'input_type' => 'game',
                'packages' => [
                    ['id' => 'pubg-60', 'label' => '60 UC', 'price' => 0.99],
                    ['id' => 'pubg-325', 'label' => '325 UC', 'price' => 4.99],
                    ['id' => 'pubg-660', 'label' => '660 UC', 'price' => 9.99],
                    ['id' => 'pubg-1800', 'label' => '1800 UC', 'price' => 24.99],
                ],
            ],
            [
                'id' => 'freefire',
                'name' => 'Free Fire',
                'category_id' => $gamesCategory->id,
                'price' => 0.99,
                'description' => 'Recharge Free Fire Diamonds directly to your account in seconds.',
                'image' => 'products/freefire.jpg',
                'stock' => 999,
                'active' => true,
                'emoji' => '🔥',
                'gradient_from' => '#7c1d00',
                'gradient_to' => '#d4380d',
                'input_type' => 'game',
                'packages' => [
                    ['id' => 'ff-100', 'label' => '100 Diamonds', 'price' => 0.99],
                    ['id' => 'ff-520', 'label' => '520 Diamonds', 'price' => 4.99],
                    ['id' => 'ff-1080', 'label' => '1080 Diamonds', 'price' => 9.99],
                ],
            ],
            [
                'id' => 'mlbb',
                'name' => 'Mobile Legends',
                'category_id' => $gamesCategory->id,
                'price' => 1.49,
                'description' => 'Buy Mobile Legends Diamonds with your Player ID and Server ID.',
                'image' => 'products/mlbb.jpg',
                'stock' => 999,
                'active' => true,
                'emoji' => '⚔️',
                'gradient_from' => '#1a0044',
                'gradient_to' => '#5b21b6',
                'input_type' => 'game',
                'packages' => [
                    ['id' => 'ml-100', 'label' => '100 Diamonds', 'price' => 1.49],
                    ['id' => 'ml-500', 'label' => '500 Diamonds', 'price' => 6.99],
                    ['id' => 'ml-1000', 'label' => '1000 Diamonds', 'price' => 12.99],
                ],
            ],
            [
                'id' => 'coc',
                'name' => 'Clash of Clans',
                'category_id' => $gamesCategory->id,
                'price' => 0.99,
                'description' => 'Get Clash of Clans Gems instantly. Enter your Player Tag to recharge.',
                'image' => 'products/coc.jpg',
                'stock' => 999,
                'active' => true,
                'emoji' => '🏰',
                'gradient_from' => '#1a3a00',
                'gradient_to' => '#4d7c0f',
                'input_type' => 'game',
                'packages' => [
                    ['id' => 'coc-80', 'label' => '80 Gems', 'price' => 0.99],
                    ['id' => 'coc-500', 'label' => '500 Gems', 'price' => 4.99],
                    ['id' => 'coc-1200', 'label' => '1200 Gems', 'price' => 9.99],
                ],
            ],
            [
                'id' => 'brawlstars',
                'name' => 'Brawl Stars',
                'category_id' => $gamesCategory->id,
                'price' => 0.99,
                'description' => 'Top up Brawl Stars Gems for your Supercell ID account.',
                'image' => 'products/brawlstars.jpg',
                'stock' => 999,
                'active' => true,
                'emoji' => '⭐',
                'gradient_from' => '#4a1580',
                'gradient_to' => '#7c3aed',
                'input_type' => 'game',
                'packages' => [
                    ['id' => 'bs-80', 'label' => '80 Gems', 'price' => 0.99],
                    ['id' => 'bs-170', 'label' => '170 Gems', 'price' => 1.99],
                    ['id' => 'bs-360', 'label' => '360 Gems', 'price' => 3.99],
                ],
            ],
            [
                'id' => 'tiktok',
                'name' => 'TikTok Coins',
                'category_id' => $gamesCategory->id,
                'price' => 1.29,
                'description' => 'Send gifts on TikTok LIVE by topping up Coins to your account.',
                'image' => 'products/tiktok.jpg',
                'stock' => 999,
                'active' => true,
                'emoji' => '🎵',
                'gradient_from' => '#000000',
                'gradient_to' => '#1a1a1a',
                'input_type' => 'game',
                'packages' => [
                    ['id' => 'tt-100', 'label' => '100 Coins', 'price' => 1.29],
                    ['id' => 'tt-500', 'label' => '500 Coins', 'price' => 5.99],
                    ['id' => 'tt-1000', 'label' => '1000 Coins', 'price' => 10.99],
                ],
            ],
            // Gift Cards
            [
                'id' => 'playstation',
                'name' => 'PlayStation',
                'category_id' => $giftcardsCategory->id,
                'price' => 10,
                'description' => 'Buy PlayStation Store gift cards. Code delivered instantly to your email.',
                'image' => 'products/playstation.jpg',
                'stock' => 999,
                'active' => true,
                'emoji' => '🎮',
                'gradient_from' => '#003087',
                'gradient_to' => '#0070cc',
                'input_type' => 'giftcard',
                'packages' => [
                    ['id' => 'ps-10', 'label' => '$10 Gift Card', 'price' => 10],
                    ['id' => 'ps-25', 'label' => '$25 Gift Card', 'price' => 25],
                    ['id' => 'ps-50', 'label' => '$50 Gift Card', 'price' => 50],
                ],
            ],
            [
                'id' => 'xbox',
                'name' => 'Xbox',
                'category_id' => $giftcardsCategory->id,
                'price' => 10,
                'description' => 'Purchase Xbox gift cards for the Microsoft Store. Instant delivery.',
                'image' => 'products/xbox.jpg',
                'stock' => 999,
                'active' => true,
                'emoji' => '🟢',
                'gradient_from' => '#0d3b00',
                'gradient_to' => '#107c10',
                'input_type' => 'giftcard',
                'packages' => [
                    ['id' => 'xbox-10', 'label' => '$10 Gift Card', 'price' => 10],
                    ['id' => 'xbox-25', 'label' => '$25 Gift Card', 'price' => 25],
                    ['id' => 'xbox-50', 'label' => '$50 Gift Card', 'price' => 50],
                ],
            ],
            [
                'id' => 'steam',
                'name' => 'Steam',
                'category_id' => $giftcardsCategory->id,
                'price' => 10,
                'description' => 'Add funds to your Steam Wallet with a digital gift card. Instant code delivery.',
                'image' => 'products/steam.jpg',
                'stock' => 999,
                'active' => true,
                'emoji' => '🖥️',
                'gradient_from' => '#0c1a2e',
                'gradient_to' => '#1b2838',
                'input_type' => 'giftcard',
                'packages' => [
                    ['id' => 'steam-10', 'label' => '$10 Gift Card', 'price' => 10],
                    ['id' => 'steam-20', 'label' => '$20 Gift Card', 'price' => 20],
                    ['id' => 'steam-50', 'label' => '$50 Gift Card', 'price' => 50],
                ],
            ],
            [
                'id' => 'itunes',
                'name' => 'iTunes',
                'category_id' => $giftcardsCategory->id,
                'price' => 10,
                'description' => 'Buy iTunes App Store & iTunes gift cards. Code delivered to your account.',
                'image' => 'products/itunes.jpg',
                'stock' => 999,
                'active' => true,
                'emoji' => '🍎',
                'gradient_from' => '#4a0080',
                'gradient_to' => '#8e00c4',
                'input_type' => 'giftcard',
                'packages' => [
                    ['id' => 'itunes-10', 'label' => '$10 Gift Card', 'price' => 10],
                    ['id' => 'itunes-25', 'label' => '$25 Gift Card', 'price' => 25],
                    ['id' => 'itunes-50', 'label' => '$50 Gift Card', 'price' => 50],
                ],
            ],
            [
                'id' => 'razergold',
                'name' => 'Razer Gold',
                'category_id' => $giftcardsCategory->id,
                'price' => 5,
                'description' => 'Get Razer Gold pins instantly. Use them in 2,500+ games and apps.',
                'image' => 'products/razergold.jpg',
                'stock' => 999,
                'active' => true,
                'emoji' => '🟡',
                'gradient_from' => '#1a1200',
                'gradient_to' => '#a37c00',
                'input_type' => 'giftcard',
                'packages' => [
                    ['id' => 'rg-5', 'label' => '$5 Razer Gold', 'price' => 5],
                    ['id' => 'rg-10', 'label' => '$10 Razer Gold', 'price' => 10],
                    ['id' => 'rg-20', 'label' => '$20 Razer Gold', 'price' => 20],
                ],
            ],
            // Subscriptions
            [
                'id' => 'chatgpt',
                'name' => 'ChatGPT Plus',
                'category_id' => $subscriptionsCategory->id,
                'price' => 20,
                'description' => 'Activate ChatGPT Plus subscription on your OpenAI account via email.',
                'image' => 'products/chatgpt.jpg',
                'stock' => 999,
                'active' => true,
                'emoji' => '🤖',
                'gradient_from' => '#0a2a1a',
                'gradient_to' => '#10a37f',
                'input_type' => 'subscription',
                'packages' => [
                    ['id' => 'cgpt-1m', 'label' => '1 Month', 'price' => 20],
                    ['id' => 'cgpt-3m', 'label' => '3 Months', 'price' => 57],
                ],
            ],
            [
                'id' => 'canva',
                'name' => 'Canva Pro',
                'category_id' => $subscriptionsCategory->id,
                'price' => 12.99,
                'description' => 'Upgrade to Canva Pro for unlimited templates and premium assets.',
                'image' => 'products/canva.jpg',
                'stock' => 999,
                'active' => true,
                'emoji' => '🎨',
                'gradient_from' => '#0e2040',
                'gradient_to' => '#00c4cc',
                'input_type' => 'subscription',
                'packages' => [
                    ['id' => 'canva-1m', 'label' => '1 Month', 'price' => 12.99],
                    ['id' => 'canva-1y', 'label' => '1 Year', 'price' => 119.99],
                ],
            ],
            [
                'id' => 'netflix',
                'name' => 'Netflix',
                'category_id' => $subscriptionsCategory->id,
                'price' => 15.49,
                'description' => 'Get Netflix subscription delivered to your account email.',
                'image' => 'products/netflix.jpg',
                'stock' => 999,
                'active' => true,
                'emoji' => '📺',
                'gradient_from' => '#1a0000',
                'gradient_to' => '#e50914',
                'input_type' => 'subscription',
                'packages' => [
                    ['id' => 'netflix-1m', 'label' => '1 Month', 'price' => 15.49],
                ],
            ],
            [
                'id' => 'youtube',
                'name' => 'YouTube Premium',
                'category_id' => $subscriptionsCategory->id,
                'price' => 13.99,
                'description' => 'Enjoy YouTube Premium — ad-free, background play, and YouTube Music.',
                'image' => 'products/youtube.jpg',
                'stock' => 999,
                'active' => true,
                'emoji' => '▶️',
                'gradient_from' => '#1a0000',
                'gradient_to' => '#cc0000',
                'input_type' => 'subscription',
                'packages' => [
                    ['id' => 'yt-1m', 'label' => '1 Month', 'price' => 13.99],
                ],
            ],
            [
                'id' => 'nordvpn',
                'name' => 'NordVPN',
                'category_id' => $subscriptionsCategory->id,
                'price' => 11.99,
                'description' => 'Secure your internet connection with NordVPN — activate via your email.',
                'image' => 'products/nordvpn.jpg',
                'stock' => 999,
                'active' => true,
                'emoji' => '🔒',
                'gradient_from' => '#00006b',
                'gradient_to' => '#4687c9',
                'input_type' => 'subscription',
                'packages' => [
                    ['id' => 'nord-1m', 'label' => '1 Month', 'price' => 11.99],
                    ['id' => 'nord-1y', 'label' => '1 Year', 'price' => 59.99],
                ],
            ],
        ];

        foreach ($products as $productData) {
            // Remove 'id' from data (it's used for lookup only)
            $id = $productData['id'];
            unset($productData['id']);

            Product::firstOrCreate(
                ['name' => $productData['name']],
                $productData
            );
        }
    }
}
