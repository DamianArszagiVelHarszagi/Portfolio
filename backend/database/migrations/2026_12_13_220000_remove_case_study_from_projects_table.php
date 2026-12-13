<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('projects', function (Blueprint $table) {
            $table->dropColumn(['idea', 'mission', 'result', 'gallery']);
        });
    }

    public function down(): void
    {
        Schema::table('projects', function (Blueprint $table) {
            $table->text('idea')->nullable();
            $table->text('mission')->nullable();
            $table->text('result')->nullable();
            $table->json('gallery')->nullable();
        });
    }
};
