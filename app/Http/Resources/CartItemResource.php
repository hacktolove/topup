<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class CartItemResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => (string) $this->id,
            'product' => ProductResource::make($this->product),
            'selectedPackage' => [
                'id' => $this->package_id,
                'label' => $this->package_label,
                'price' => (float) $this->package_price,
            ],
            'userInput' => $this->user_input,
        ];
    }
}
