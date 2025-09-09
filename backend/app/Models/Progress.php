<?php

namespace App\Models;

class Progress extends BaseModel
{
    protected $collection = 'progress';
    protected $fillable = [
        'enrollment_id',
        'course_id',
        'module_id',
        'lesson_id',
        'student_id',
        'status',
        'completion_percentage',
        'time_spent',
        'last_position',
        'completed_at',
        'created_at',
        'updated_at'
    ];
    
    protected $casts = [
        'completion_percentage' => 'integer',
        'time_spent' => 'integer',
        'last_position' => 'integer',
        'completed_at' => 'datetime',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get the enrollment that this progress belongs to.
     */
    public function enrollment()
    {
        return $this->belongsTo(Enrollment::class, 'enrollment_id', '_id');
    }

    /**
     * Get the course that this progress belongs to.
     */
    public function course()
    {
        return $this->belongsTo(Course::class, 'course_id', '_id');
    }

    /**
     * Get the module that this progress belongs to.
     */
    public function module()
    {
        return $this->belongsTo(Module::class, 'module_id', '_id');
    }

    /**
     * Get the lesson that this progress belongs to.
     */
    public function lesson()
    {
        return $this->belongsTo(Lesson::class, 'lesson_id', '_id');
    }

    /**
     * Get the student (user) for this progress.
     */
    public function student()
    {
        return $this->belongsTo(User::class, 'student_id', '_id');
    }

    /**
     * Scope to get completed progress
     */
    public function scopeCompleted($query)
    {
        return $query->where('status', 'completed');
    }

    /**
     * Scope to get progress by student
     */
    public function scopeByStudent($query, $studentId)
    {
        return $query->where('student_id', $studentId);
    }

    /**
     * Scope to get progress by course
     */
    public function scopeByCourse($query, $courseId)
    {
        return $query->where('course_id', $courseId);
    }

    /**
     * Scope to get progress by lesson
     */
    public function scopeByLesson($query, $lessonId)
    {
        return $query->where('lesson_id', $lessonId);
    }

    /**
     * Check if progress is completed
     */
    public function isCompleted()
    {
        return $this->status === 'completed';
    }

    /**
     * Check if progress is in progress
     */
    public function isInProgress()
    {
        return $this->status === 'in_progress';
    }

    /**
     * Mark progress as completed
     */
    public function markAsCompleted()
    {
        $this->status = 'completed';
        $this->completion_percentage = 100;
        $this->completed_at = now();
        $this->save();

        // Update enrollment progress
        if ($this->enrollment) {
            $this->enrollment->updateProgress();
        }
    }

    /**
     * Update progress percentage
     */
    public function updateProgress($percentage)
    {
        $this->completion_percentage = min(100, max(0, $percentage));
        
        if ($this->completion_percentage >= 100) {
            $this->markAsCompleted();
        } else {
            $this->status = 'in_progress';
            $this->save();
        }
    }

    /**
     * Update time spent on lesson
     */
    public function updateTimeSpent($seconds)
    {
        $this->time_spent = $seconds;
        $this->save();
    }

    /**
     * Update last position in video/lesson
     */
    public function updateLastPosition($position)
    {
        $this->last_position = $position;
        $this->save();
    }

    /**
     * Convert the model instance to an array.
     */
    public function toArray()
    {
        $array = parent::toArray();
        
        // Convert MongoDB dates to ISO strings
        if (isset($array['completed_at']) && $array['completed_at'] instanceof \MongoDB\BSON\UTCDateTime) {
            $array['completed_at'] = $array['completed_at']->toDateTime()->format('c');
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
