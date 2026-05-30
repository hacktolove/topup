<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminUserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        User::firstOrCreate(
            ['email' => 'admin@topup.com'],
            [
                'name' => 'Admin User',
                'password' => Hash::make('topup'),
                'is_admin' => true,
                'theme' => 'light',
                'language' => 'en',
                'notification_preferences' => [
                    'email' => true,
                    'push' => false,
                ],
            ]
        );
    }
}
