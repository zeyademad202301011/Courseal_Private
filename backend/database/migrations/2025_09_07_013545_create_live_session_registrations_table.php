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
        Schema::create('live_session_registrations', function (Blueprint $table) {
            $table->id();
            $table->string('live_session_id');
            $table->string('user_id');
            $table->string('user_name');
            $table->string('user_email');
            $table->boolean('attended')->default(false);
            $table->timestamp('registered_at');
            $table->timestamps();
            
            // Ensure unique registration per user per session
            $table->unique(['live_session_id', 'user_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('live_session_registrations');
    }
};
