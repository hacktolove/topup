<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('products', function (Blueprint $table) {
            $table->string('emoji')->nullable()->after('image');
            $table->string('gradient_from')->nullable()->after('emoji');
            $table->string('gradient_to')->nullable()->after('gradient_from');
            $table->string('input_type')->nullable()->after('gradient_to');
            $table->json('packages')->nullable()->after('input_type');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('products', function (Blueprint $table) {
            $table->dropColumn(['emoji', 'gradient_from', 'gradient_to', 'input_type', 'packages']);
        });
    }
};
