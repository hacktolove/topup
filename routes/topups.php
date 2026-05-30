<?php

use App\Http\Controllers\CartController;
use App\Http\Controllers\TopupsController;
use App\Http\Controllers\UserPreferenceController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'verified'])->group(function () {
    Route::patch('/preferences/language', [UserPreferenceController::class, 'updateLanguage'])
        ->name('preferences.language');
    Route::post('/cart/items', [CartController::class, 'store'])->name('cart.store');
    Route::delete('/cart/items', [CartController::class, 'clear'])->name('cart.clear');
    Route::delete('/cart/items/{cart}', [CartController::class, 'destroy'])->name('cart.destroy');
    Route::get('/', [TopupsController::class, 'index'])->name('topups.index');
    Route::get('/shop', [TopupsController::class, 'shop'])->name('topups.shop');
    Route::get('/product/{id}', [TopupsController::class, 'product'])->name('topups.product');
    Route::get('/cart', [TopupsController::class, 'cart'])->name('topups.cart');
    Route::get('/checkout', [TopupsController::class, 'checkout'])->name('topups.checkout');
    Route::get('/orders', [TopupsController::class, 'orders'])->name('topups.orders');
    Route::get('/wallet', [TopupsController::class, 'wallet'])->name('topups.wallet');
    Route::get('/account', [TopupsController::class, 'account'])->name('topups.account');
});
