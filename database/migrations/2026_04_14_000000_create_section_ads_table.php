<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('section_ads', function (Blueprint $table) {
            $table->id();
            $table->string('section_key');
            $table->string('title');
            $table->string('subtitle')->nullable();
            $table->string('background');
            $table->string('emoji')->nullable();
            $table->string('link_url')->nullable();
            $table->unsignedInteger('order')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('section_ads');
    }
};
