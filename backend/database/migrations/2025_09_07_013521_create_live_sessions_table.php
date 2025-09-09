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
        Schema::create('live_sessions', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('description');
            $table->string('instructor_id');
            $table->string('instructor_name');
            $table->string('instructor_avatar')->nullable();
            $table->decimal('instructor_rating', 3, 2)->default(0);
            $table->integer('instructor_students')->default(0);
            $table->date('session_date');
            $table->time('session_time');
            $table->integer('duration_minutes');
            $table->integer('attendees')->default(0);
            $table->integer('max_attendees');
            $table->decimal('price', 8, 2)->default(0);
            $table->boolean('is_free')->default(false);
            $table->json('tags')->nullable();
            $table->string('thumbnail')->nullable();
            $table->boolean('is_live')->default(false);
            $table->string('meeting_url')->nullable();
            $table->string('meeting_id')->nullable();
            $table->string('meeting_password')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('live_sessions');
    }
};
