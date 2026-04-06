<?php

namespace App\Http\Controllers;

use App\Http\Resources\ProductResource;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class TopupsController extends Controller
{
    public function index(Request $request)
    {
        try {
            $category = $request->query('category');

            $products = Product::with('category')
                ->where('active', true)
                ->where('stock', '>', 0)
                ->when($category, fn($q) => $q->whereHas('category', fn($q) => $q->where('slug', $category)))
                ->get();

            // Group products by category for homepage sections
            $groupedProducts = $products->groupBy(fn($p) => $p->category->slug);

            return Inertia::render('Topups/Index', [
                'products' => ProductResource::collection($products),
                'groupedProducts' => $groupedProducts->map(fn($group) => ProductResource::collection($group)->values()->toArray()),
                'activeCategory' => $category,
            ], 'TopupsLayout');
        } catch (\Exception $e) {
            return Inertia::render('Topups/Index', [
                'error' => 'Failed to load products',
            ], 'TopupsLayout');
        }
    }

    public function shop(Request $request)
    {
        try {
            $category = $request->query('category');

            $products = Product::with('category')
                ->where('active', true)
                ->where('stock', '>', 0)
                ->when($category, fn($q) => $q->whereHas('category', fn($q) => $q->where('slug', $category)))
                ->get();

            return Inertia::render('Topups/Shop', [
                'products' => ProductResource::collection($products),
                'activeCategory' => $category,
            ], 'TopupsLayout');
        } catch (\Exception $e) {
            return Inertia::render('Topups/Shop', [
                'error' => 'Failed to load products',
            ], 'TopupsLayout');
        }
    }

    public function product($id)
    {
        try {
            $product = Product::with('category')->findOrFail($id);

            return Inertia::render('Topups/Product', [
                'product' => ProductResource::make($product),
            ], 'TopupsLayout');
        } catch (\Exception $e) {
            return Inertia::render('Topups/Product', [
                'error' => 'Product not found',
            ], 'TopupsLayout');
        }
    }

    public function cart()
    {
        return Inertia::render('Topups/Cart', [], 'TopupsLayout');
    }

    public function checkout()
    {
        return Inertia::render('Topups/Checkout', [], 'TopupsLayout');
    }

    public function orders()
    {
        return Inertia::render('Topups/Orders', [], 'TopupsLayout');
    }

    public function wallet()
    {
        return Inertia::render('Topups/Wallet', [], 'TopupsLayout');
    }

    public function account()
    {
        return Inertia::render('Topups/Account', [], 'TopupsLayout');
    }
}
