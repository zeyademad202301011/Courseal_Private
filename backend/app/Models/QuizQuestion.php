<?php

namespace App\Models;

use MongoDB\Laravel\Eloquent\Model;

class QuizQuestion extends Model
{
    protected $connection = 'mongodb';
    protected $collection = 'quiz_questions';

    protected $fillable = [
        'quiz_id',
        'question',
        'question_type',
        'options',
        'correct_answer',
        'explanation',
        'points',
        'order_index',
    ];

    protected $casts = [
        'options' => 'array',
        'correct_answer' => 'array',
        'points' => 'integer',
        'order_index' => 'integer',
    ];

    public function quiz()
    {
        return $this->belongsTo(CourseQuiz::class, 'quiz_id');
    }
}
