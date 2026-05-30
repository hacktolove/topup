<?php

namespace Database\Seeders;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\User;
use App\Models\Wallet;
use App\Models\WalletTransaction;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DemoUserSeeder extends Seeder
{
    public function run(): void
    {
        $user = User::firstOrCreate(
            ['email' => 'demo@topup.com'],
            [
                'name' => 'Demo User',
                'password' => Hash::make('topup'),
                'is_admin' => false,
                'theme' => 'dark',
                'language' => 'en',
                'notification_preferences' => [
                    'email' => true,
                    'push' => true,
                ],
            ]
        );

        $wallet = Wallet::firstOrCreate(
            ['user_id' => $user->id],
            ['balance' => 250.00]
        );

        if ($wallet->wasRecentlyCreated || $wallet->transactions()->count() === 0) {
            WalletTransaction::firstOrCreate(
                [
                    'wallet_id' => $wallet->id,
                    'description' => 'Welcome bonus',
                ],
                [
                    'type' => 'credit',
                    'amount' => 250.00,
                    'balance_after' => 250.00,
                ]
            );
        }

        $pubg = Product::where('name', 'PUBG Mobile')->first();
        $steam = Product::where('name', 'Steam')->first();

        if ($pubg && $user->orders()->count() === 0) {
            $order = Order::create([
                'user_id' => $user->id,
                'status' => 'completed',
                'total' => 4.99,
            ]);

            OrderItem::create([
                'order_id' => $order->id,
                'product_id' => $pubg->id,
                'quantity' => 1,
                'price' => 4.99,
                'subtotal' => 4.99,
            ]);
        }

        if ($steam && $user->orders()->where('total', 10)->count() === 0) {
            $order = Order::create([
                'user_id' => $user->id,
                'status' => 'processing',
                'total' => 10.00,
            ]);

            OrderItem::create([
                'order_id' => $order->id,
                'product_id' => $steam->id,
                'quantity' => 1,
                'price' => 10.00,
                'subtotal' => 10.00,
            ]);
        }
    }
}
