<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class UserPreferenceController extends Controller
{
    public function updateLanguage(Request $request)
    {
        $validated = $request->validate([
            'language' => ['required', 'in:en,ar'],
        ]);

        $request->user()->update(['language' => $validated['language']]);

        return back();
    }
}
