<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('hotels', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('location');
            $table->text('description')->nullable();
            $table->integer('price_per_night')->default(2000);
            $table->decimal('rating', 3, 1)->default(4.5);
            $table->integer('reviews')->default(50);
            $table->string('image')->nullable();
            $table->json('amenities')->nullable();
            $table->json('rooms')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('hotels');
    }
};
