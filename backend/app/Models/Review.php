<?php

namespace App\Models;

class Review extends BaseModel
{
    protected $collection = 'reviews';
    protected $fillable = [
        'course_id',
        'student_id',
        'rating',
        'title',
        'content',
        'is_verified',
        'is_helpful',
        'helpful_count',
        'created_at',
        'updated_at'
    ];
    
    protected $casts = [
        'rating' => 'integer',
        'is_verified' => 'boolean',
        'is_helpful' => 'boolean',
        'helpful_count' => 'integer',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get the course that this review is for.
     */
    public function course()
    {
        return $this->belongsTo(Course::class, 'course_id', '_id');
    }

    /**
     * Get the student (user) who wrote this review.
     */
    public function student()
    {
        return $this->belongsTo(User::class, 'student_id', '_id');
    }

    /**
     * Scope to get verified reviews
     */
    public function scopeVerified($query)
    {
        return $query->where('is_verified', true);
    }

    /**
     * Scope to get reviews by rating
     */
    public function scopeByRating($query, $rating)
    {
        return $query->where('rating', $rating);
    }

    /**
     * Scope to get reviews by course
     */
    public function scopeByCourse($query, $courseId)
    {
        return $query->where('course_id', $courseId);
    }

    /**
     * Scope to get reviews by student
     */
    public function scopeByStudent($query, $studentId)
    {
        return $query->where('student_id', $studentId);
    }

    /**
     * Scope to get helpful reviews
     */
    public function scopeHelpful($query)
    {
        return $query->where('is_helpful', true);
    }

    /**
     * Check if review is verified
     */
    public function isVerified()
    {
        return $this->is_verified;
    }

    /**
     * Check if review is helpful
     */
    public function isHelpful()
    {
        return $this->is_helpful;
    }

    /**
     * Mark review as helpful
     */
    public function markAsHelpful()
    {
        $this->is_helpful = true;
        $this->helpful_count++;
        $this->save();
    }

    /**
     * Get star rating display
     */
    public function getStarRatingAttribute()
    {
        return str_repeat('★', $this->rating) . str_repeat('☆', 5 - $this->rating);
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
