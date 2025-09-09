<?php

namespace App\Models;

use MongoDB\Laravel\Eloquent\Model;

class CourseQuiz extends Model
{
    protected $connection = 'mongodb';
    protected $collection = 'course_quizzes';

    protected $fillable = [
        'course_id',
        'module_id',
        'title',
        'description',
        'time_limit',
        'passing_score',
        'max_attempts',
        'is_published',
    ];

    protected $casts = [
        'is_published' => 'boolean',
        'time_limit' => 'integer',
        'passing_score' => 'integer',
        'max_attempts' => 'integer',
    ];

    public function course()
    {
        return $this->belongsTo(Course::class, 'course_id');
    }

    public function module()
    {
        return $this->belongsTo(CourseModule::class, 'module_id');
    }

    public function questions()
    {
        return $this->hasMany(QuizQuestion::class, 'quiz_id')->orderBy('order_index');
    }

    public function getTotalPointsAttribute()
    {
        return $this->questions()->sum('points');
    }
}
