<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class SectionAdResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'sectionKey' => $this->section_key,
            'title' => $this->title,
            'subtitle' => $this->subtitle,
            'background' => $this->background,
            'emoji' => $this->emoji,
            'linkUrl' => $this->link_url,
        ];
    }
}
