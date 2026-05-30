<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use Illuminate\Http\Request;

class CartController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'product_id' => ['required', 'exists:products,id'],
            'package_id' => ['required', 'string', 'max:255'],
            'package_label' => ['required', 'string', 'max:255'],
            'package_price' => ['required', 'numeric', 'min:0'],
            'user_input' => ['nullable', 'array'],
            'user_input.gameId' => ['nullable', 'string', 'max:255'],
            'user_input.serverId' => ['nullable', 'string', 'max:255'],
            'user_input.email' => ['nullable', 'email', 'max:255'],
        ]);

        Cart::firstOrCreate(
            [
                'user_id' => $request->user()->id,
                'product_id' => $validated['product_id'],
                'package_id' => $validated['package_id'],
            ],
            [
                'package_label' => $validated['package_label'],
                'package_price' => $validated['package_price'],
                'user_input' => $validated['user_input'] ?? null,
                'quantity' => 1,
            ]
        );

        return back();
    }

    public function destroy(Request $request, Cart $cart)
    {
        if ($cart->user_id !== $request->user()->id) {
            abort(403);
        }

        $cart->delete();

        return back();
    }

    public function clear(Request $request)
    {
        Cart::where('user_id', $request->user()->id)->delete();

        return back();
    }
}
