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
        Schema::create('course_lessons', function (Blueprint $table) {
            $table->id();
            $table->string('course_id');
            $table->string('module_id');
            $table->string('title');
            $table->text('description')->nullable();
            $table->enum('lesson_type', ['video', 'reading', 'quiz', 'assignment', 'live_session']);
            $table->text('content')->nullable(); // For reading lessons
            $table->string('video_url')->nullable(); // For video lessons
            $table->integer('video_duration')->nullable(); // Duration in seconds
            $table->string('quiz_id')->nullable(); // Reference to quiz if lesson_type is quiz
            $table->integer('order_index')->default(0);
            $table->boolean('is_published')->default(true);
            $table->boolean('is_preview')->default(false); // Free preview lesson
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('course_lessons');
    }
};
