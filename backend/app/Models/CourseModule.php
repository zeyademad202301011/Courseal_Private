<?php

namespace App\Models;

use MongoDB\Laravel\Eloquent\Model;

class CourseModule extends Model
{
    protected $connection = 'mongodb';
    protected $collection = 'course_modules';

    protected $fillable = [
        'course_id',
        'title',
        'description',
        'order_index',
        'is_published',
    ];

    protected $casts = [
        'is_published' => 'boolean',
        'order_index' => 'integer',
    ];

    public function course()
    {
        return $this->belongsTo(Course::class, 'course_id');
    }

    public function lessons()
    {
        return $this->hasMany(CourseLesson::class, 'module_id')->orderBy('order_index');
    }

    public function quizzes()
    {
        return $this->hasMany(CourseQuiz::class, 'module_id');
    }
}
