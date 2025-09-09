<?php

namespace App\Models;

class Course extends BaseModel
{
    protected $collection = 'courses';
    protected $fillable = [
        'title',
        'description',
        'slug',
        'category',
        'difficulty_level',
        'duration',
        'price',
        'instructor_id',
        'institution_id',
        'thumbnail',
        'banner_image',
        'status',
        'is_featured',
        'is_published',
        'prerequisites',
        'learning_objectives',
        'target_audience',
        'language',
        'certificate_available',
        'max_students',
        'enrollment_count',
        'rating',
        'review_count',
        'created_at',
        'updated_at'
    ];
    
    protected $casts = [
        'price' => 'decimal:2',
        'duration' => 'integer',
        'max_students' => 'integer',
        'enrollment_count' => 'integer',
        'rating' => 'float',
        'review_count' => 'integer',
        'is_featured' => 'boolean',
        'is_published' => 'boolean',
        'certificate_available' => 'boolean',
        'prerequisites' => 'array',
        'learning_objectives' => 'array',
        'target_audience' => 'array',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get the instructor for this course.
     */
    public function instructor()
    {
        return $this->belongsTo(User::class, 'instructor_id', '_id');
    }

    /**
     * Get the institution for this course.
     */
    public function institution()
    {
        return $this->belongsTo(User::class, 'institution_id', '_id');
    }

    /**
     * Get the modules for this course.
     */
    public function modules()
    {
        return $this->hasMany(CourseModule::class, 'course_id')->orderBy('order_index');
    }

    /**
     * Get the enrollments for this course.
     */
    public function enrollments()
    {
        return $this->hasMany(Enrollment::class, 'course_id', '_id');
    }

    /**
     * Get the reviews for this course.
     */
    public function reviews()
    {
        return $this->hasMany(Review::class, 'course_id', '_id');
    }

    /**
     * Get the discussions for this course.
     */
    public function discussions()
    {
        return $this->hasMany(Discussion::class, 'course_id', '_id');
    }

    /**
     * Scope to get published courses
     */
    public function scopePublished($query)
    {
        return $query->where('is_published', true);
    }

    /**
     * Scope to get featured courses
     */
    public function scopeFeatured($query)
    {
        return $query->where('is_featured', true);
    }

    /**
     * Scope to get courses by category
     */
    public function scopeByCategory($query, $category)
    {
        return $query->where('category', $category);
    }

    /**
     * Scope to get courses by difficulty level
     */
    public function scopeByDifficulty($query, $difficulty)
    {
        return $query->where('difficulty_level', $difficulty);
    }

    /**
     * Scope to get courses by instructor
     */
    public function scopeByInstructor($query, $instructorId)
    {
        return $query->where('instructor_id', $instructorId);
    }

    /**
     * Get the lessons for this course
     */
    public function lessons()
    {
        return $this->hasMany(CourseLesson::class, 'course_id')->orderBy('order_index');
    }

    /**
     * Get the quizzes for this course
     */
    public function quizzes()
    {
        return $this->hasMany(CourseQuiz::class, 'course_id');
    }

    /**
     * Get the average rating for this course
     */
    public function getAverageRatingAttribute()
    {
        return $this->reviews()->avg('rating') ?? 0;
    }

    /**
     * Get the total number of students enrolled
     */
    public function getTotalEnrollmentsAttribute()
    {
        return $this->enrollments()->count();
    }

    /**
     * Check if user is enrolled in this course
     */
    public function isEnrolled($userId)
    {
        return $this->enrollments()->where('student_id', $userId)->exists();
    }

    /**
     * Convert the model instance to an array.
     */
    public function toArray()
    {
        $array = parent::toArray();
        
        // Ensure arrays are properly formatted
        if (isset($array['prerequisites']) && !is_array($array['prerequisites'])) {
            $array['prerequisites'] = [];
        }
        if (isset($array['learning_objectives']) && !is_array($array['learning_objectives'])) {
            $array['learning_objectives'] = [];
        }
        if (isset($array['target_audience']) && !is_array($array['target_audience'])) {
            $array['target_audience'] = [];
        }
        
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
