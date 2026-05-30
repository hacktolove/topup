<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('cart', function (Blueprint $table) {
            $table->string('package_id')->after('product_id');
            $table->string('package_label')->after('package_id');
            $table->decimal('package_price', 10, 2)->after('package_label');
            $table->json('user_input')->nullable()->after('package_price');

            $table->unique(['user_id', 'product_id', 'package_id']);
        });
    }

    public function down(): void
    {
        Schema::table('cart', function (Blueprint $table) {
            $table->dropUnique(['user_id', 'product_id', 'package_id']);
            $table->dropColumn(['package_id', 'package_label', 'package_price', 'user_input']);
        });
    }
};
