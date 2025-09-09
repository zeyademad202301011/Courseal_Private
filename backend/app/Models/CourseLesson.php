<?php

namespace App\Models;

use MongoDB\Laravel\Eloquent\Model;

class CourseLesson extends Model
{
    protected $connection = 'mongodb';
    protected $collection = 'course_lessons';

    protected $fillable = [
        'course_id',
        'module_id',
        'title',
        'description',
        'lesson_type',
        'content',
        'video_url',
        'video_duration',
        'quiz_id',
        'order_index',
        'is_published',
        'is_preview',
    ];

    protected $casts = [
        'is_published' => 'boolean',
        'is_preview' => 'boolean',
        'video_duration' => 'integer',
        'order_index' => 'integer',
    ];

    public function course()
    {
        return $this->belongsTo(Course::class, 'course_id');
    }

    public function module()
    {
        return $this->belongsTo(CourseModule::class, 'module_id');
    }

    public function quiz()
    {
        return $this->belongsTo(CourseQuiz::class, 'quiz_id');
    }

    public function progress()
    {
        return $this->hasMany(LessonProgress::class, 'lesson_id');
    }

    public function getFormattedDurationAttribute()
    {
        if (!$this->video_duration) return null;
        
        $minutes = floor($this->video_duration / 60);
        $seconds = $this->video_duration % 60;
        
        return sprintf('%d:%02d', $minutes, $seconds);
    }
}
