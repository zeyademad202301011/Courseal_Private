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
        Schema::create('quiz_questions', function (Blueprint $table) {
            $table->id();
            $table->string('quiz_id');
            $table->text('question');
            $table->enum('question_type', ['multiple_choice', 'true_false', 'fill_blank', 'essay']);
            $table->json('options')->nullable(); // For multiple choice questions
            $table->json('correct_answer'); // Correct answer(s)
            $table->text('explanation')->nullable(); // Explanation for the answer
            $table->integer('points')->default(1);
            $table->integer('order_index')->default(0);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('quiz_questions');
    }
};
