<?php

namespace App\Models;

class Enrollment extends BaseModel
{
    protected $collection = 'enrollments';
    protected $fillable = [
        'course_id',
        'student_id',
        'instructor_id',
        'enrollment_date',
        'completion_date',
        'status',
        'progress_percentage',
        'last_accessed_at',
        'certificate_issued',
        'certificate_url',
        'notes',
        'created_at',
        'updated_at'
    ];
    
    protected $casts = [
        'enrollment_date' => 'datetime',
        'completion_date' => 'datetime',
        'last_accessed_at' => 'datetime',
        'progress_percentage' => 'integer',
        'certificate_issued' => 'boolean',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get the course that this enrollment is for.
     */
    public function course()
    {
        return $this->belongsTo(Course::class, 'course_id', '_id');
    }

    /**
     * Get the student (user who enrolled).
     */
    public function student()
    {
        return $this->belongsTo(User::class, 'student_id', '_id');
    }

    /**
     * Get the instructor for this course.
     */
    public function instructor()
    {
        return $this->belongsTo(User::class, 'instructor_id', '_id');
    }

    /**
     * Get the progress records for this enrollment.
     */
    public function progress()
    {
        return $this->hasMany(Progress::class, 'enrollment_id', '_id');
    }

    /**
     * Scope to get active enrollments
     */
    public function scopeActive($query)
    {
        return $query->where('status', 'active');
    }

    /**
     * Scope to get completed enrollments
     */
    public function scopeCompleted($query)
    {
        return $query->where('status', 'completed');
    }

    /**
     * Scope to get enrollments by student
     */
    public function scopeByStudent($query, $studentId)
    {
        return $query->where('student_id', $studentId);
    }

    /**
     * Scope to get enrollments by course
     */
    public function scopeByCourse($query, $courseId)
    {
        return $query->where('course_id', $courseId);
    }

    /**
     * Scope to get enrollments by instructor
     */
    public function scopeByInstructor($query, $instructorId)
    {
        return $query->where('instructor_id', $instructorId);
    }

    /**
     * Check if enrollment is active
     */
    public function isActive()
    {
        return $this->status === 'active';
    }

    /**
     * Check if enrollment is completed
     */
    public function isCompleted()
    {
        return $this->status === 'completed';
    }

    /**
     * Calculate progress percentage based on completed lessons
     */
    public function calculateProgress()
    {
        $totalLessons = $this->course->modules()
            ->with('lessons')
            ->get()
            ->sum(function ($module) {
                return $module->lessons->count();
            });

        if ($totalLessons === 0) {
            return 0;
        }

        $completedLessons = $this->progress()
            ->where('status', 'completed')
            ->count();

        return round(($completedLessons / $totalLessons) * 100);
    }

    /**
     * Update progress percentage
     */
    public function updateProgress()
    {
        $this->progress_percentage = $this->calculateProgress();
        
        // Check if course is completed
        if ($this->progress_percentage >= 100 && $this->status !== 'completed') {
            $this->status = 'completed';
            $this->completion_date = now();
        }
        
        $this->save();
    }

    /**
     * Convert the model instance to an array.
     */
    public function toArray()
    {
        $array = parent::toArray();
        
        // Convert MongoDB dates to ISO strings
        if (isset($array['enrollment_date']) && $array['enrollment_date'] instanceof \MongoDB\BSON\UTCDateTime) {
            $array['enrollment_date'] = $array['enrollment_date']->toDateTime()->format('c');
        }
        if (isset($array['completion_date']) && $array['completion_date'] instanceof \MongoDB\BSON\UTCDateTime) {
            $array['completion_date'] = $array['completion_date']->toDateTime()->format('c');
        }
        if (isset($array['last_accessed_at']) && $array['last_accessed_at'] instanceof \MongoDB\BSON\UTCDateTime) {
            $array['last_accessed_at'] = $array['last_accessed_at']->toDateTime()->format('c');
        }
        if (isset($array['created_at']) && $array['created_at'] instanceof \MongoDB\BSON\UTCDateTime) {
            $array['created_at'] = $array['created_at']->toDateTime()->format('c');
        }
        if (isset($array['updated_at']) && $array['updated_at'] instanceof \MongoDB\BSON\UTCDateTime) {
            $array['updated_at'] = $array['updated_at']->toDateTime()->format('c');
        }
        
        return $array;
    }
}
