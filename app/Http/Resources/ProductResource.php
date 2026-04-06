<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProductResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'category' => $this->category->slug,
            'price' => (float) $this->price,
            'description' => $this->description,
            'image' => $this->image ? asset('storage/' . $this->image) : null,
            'stock' => $this->stock,
            'emoji' => $this->emoji,
            'gradientFrom' => $this->gradient_from,
            'gradientTo' => $this->gradient_to,
            'inputType' => $this->input_type,
            'packages' => $this->packages,
        ];
    }
}
