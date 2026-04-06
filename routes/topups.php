<?php

use App\Http\Controllers\TopupsController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/', [TopupsController::class, 'index'])->name('topups.index');
    Route::get('/shop', [TopupsController::class, 'shop'])->name('topups.shop');
    Route::get('/product/{id}', [TopupsController::class, 'product'])->name('topups.product');
    Route::get('/cart', [TopupsController::class, 'cart'])->name('topups.cart');
    Route::get('/checkout', [TopupsController::class, 'checkout'])->name('topups.checkout');
    Route::get('/orders', [TopupsController::class, 'orders'])->name('topups.orders');
    Route::get('/wallet', [TopupsController::class, 'wallet'])->name('topups.wallet');
    Route::get('/account', [TopupsController::class, 'account'])->name('topups.account');
});
