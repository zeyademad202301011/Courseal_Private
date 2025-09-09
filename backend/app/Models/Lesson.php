<?php

namespace App\Models;

class Lesson extends BaseModel
{
    protected $collection = 'lessons';
    protected $fillable = [
        'module_id',
        'course_id',
        'title',
        'description',
        'content_type',
        'content_url',
        'content_text',
        'duration',
        'order',
        'is_published',
        'is_free',
        'video_url',
        'document_url',
        'thumbnail',
        'created_at',
        'updated_at'
    ];
    
    protected $casts = [
        'duration' => 'integer',
        'order' => 'integer',
        'is_published' => 'boolean',
        'is_free' => 'boolean',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get the module that this lesson belongs to.
     */
    public function module()
    {
        return $this->belongsTo(Module::class, 'module_id', '_id');
    }

    /**
     * Get the course that this lesson belongs to.
     */
    public function course()
    {
        return $this->belongsTo(Course::class, 'course_id', '_id');
    }

    /**
     * Get the progress records for this lesson.
     */
    public function progress()
    {
        return $this->hasMany(Progress::class, 'lesson_id', '_id');
    }

    /**
     * Scope to get published lessons
     */
    public function scopePublished($query)
    {
        return $query->where('is_published', true);
    }

    /**
     * Scope to get lessons by module
     */
    public function scopeByModule($query, $moduleId)
    {
        return $query->where('module_id', $moduleId);
    }

    /**
     * Scope to get lessons by course
     */
    public function scopeByCourse($query, $courseId)
    {
        return $query->where('course_id', $courseId);
    }

    /**
     * Scope to get free lessons
     */
    public function scopeFree($query)
    {
        return $query->where('is_free', true);
    }

    /**
     * Get the next lesson in the module
     */
    public function getNextLessonAttribute()
    {
        return $this->module->lessons()
            ->where('order', '>', $this->order)
            ->orderBy('order')
            ->first();
    }

    /**
     * Get the previous lesson in the module
     */
    public function getPreviousLessonAttribute()
    {
        return $this->module->lessons()
            ->where('order', '<', $this->order)
            ->orderBy('order', 'desc')
            ->first();
    }

    /**
     * Check if lesson is completed by a user
     */
    public function isCompletedBy($userId)
    {
        return $this->progress()
            ->where('student_id', $userId)
            ->where('status', 'completed')
            ->exists();
    }

    /**
     * Get lesson progress for a user
     */
    public function getProgressFor($userId)
    {
        return $this->progress()
            ->where('student_id', $userId)
            ->first();
    }

    /**
     * Convert the model instance to an array.
     */
    public function toArray()
    {
        $array = parent::toArray();
        
        // Convert MongoDB dates to ISO strings
        if (isset($array['created_at']) && $array['created_at'] instanceof \MongoDB\BSON\UTCDateTime) {
            $array['created_at'] = $array['created_at']->toDateTime()->format('c');
        }
        if (isset($array['updated_at']) && $array['updated_at'] instanceof \MongoDB\BSON\UTCDateTime) {
            $array['updated_at'] = $array['updated_at']->toDateTime()->format('c');
        }
        
        return $array;
    }
}
