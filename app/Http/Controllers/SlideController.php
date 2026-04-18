<?php

namespace App\Http\Controllers;

use App\Models\Slide;
use Illuminate\Http\JsonResponse;

class SlideController extends Controller
{
    /**
     * Get all active slides ordered by their order field
     */
    public function index(): JsonResponse
    {
        $slides = Slide::active()
            ->ordered()
            ->get(['id', 'title', 'subtitle', 'background', 'order']);

        $slides->transform(function ($slide) {
            $slide->background = asset('storage/' . $slide->background);
            return $slide;
        });

        return response()->json([
            'slides' => $slides,
        ]);
    }
}
