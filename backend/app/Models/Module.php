<?php

namespace App\Models;

class Module extends BaseModel
{
    protected $collection = 'modules';
    protected $fillable = [
        'course_id',
        'title',
        'description',
        'order',
        'duration',
        'is_published',
        'created_at',
        'updated_at'
    ];
    
    protected $casts = [
        'order' => 'integer',
        'duration' => 'integer',
        'is_published' => 'boolean',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get the course that this module belongs to.
     */
    public function course()
    {
        return $this->belongsTo(Course::class, 'course_id', '_id');
    }

    /**
     * Get the lessons for this module.
     */
    public function lessons()
    {
        return $this->hasMany(Lesson::class, 'module_id', '_id')->orderBy('order');
    }

    /**
     * Get the published lessons for this module.
     */
    public function publishedLessons()
    {
        return $this->lessons()->where('is_published', true);
    }

    /**
     * Scope to get published modules
     */
    public function scopePublished($query)
    {
        return $query->where('is_published', true);
    }

    /**
     * Scope to get modules by course
     */
    public function scopeByCourse($query, $courseId)
    {
        return $query->where('course_id', $courseId);
    }

    /**
     * Get the total duration of all lessons in this module
     */
    public function getTotalDurationAttribute()
    {
        return $this->lessons()->sum('duration');
    }

    /**
     * Get the number of lessons in this module
     */
    public function getLessonCountAttribute()
    {
        return $this->lessons()->count();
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
