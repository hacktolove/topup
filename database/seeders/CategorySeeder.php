<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $categories = [
            [
                'name' => 'Games',
                'slug' => 'games',
                'description' => 'Mobile and PC game top-ups',
                'active' => true,
            ],
            [
                'name' => 'Gift Cards',
                'slug' => 'giftcards',
                'description' => 'Digital gift cards for popular platforms',
                'active' => true,
            ],
            [
                'name' => 'Subscriptions',
                'slug' => 'subscriptions',
                'description' => 'Premium subscription services',
                'active' => true,
            ],
        ];

        foreach ($categories as $category) {
            Category::firstOrCreate(
                ['slug' => $category['slug']],
                $category
            );
        }
    }
}
