<?php

namespace App\Models;

class Discussion extends BaseModel
{
    protected $collection = 'discussions';
    protected $fillable = [
        'course_id',
        'module_id',
        'lesson_id',
        'author_id',
        'title',
        'content',
        'type',
        'is_pinned',
        'is_locked',
        'view_count',
        'reply_count',
        'last_reply_at',
        'last_reply_by',
        'created_at',
        'updated_at'
    ];
    
    protected $casts = [
        'is_pinned' => 'boolean',
        'is_locked' => 'boolean',
        'view_count' => 'integer',
        'reply_count' => 'integer',
        'last_reply_at' => 'datetime',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get the course that this discussion belongs to.
     */
    public function course()
    {
        return $this->belongsTo(Course::class, 'course_id', '_id');
    }

    /**
     * Get the module that this discussion belongs to.
     */
    public function module()
    {
        return $this->belongsTo(Module::class, 'module_id', '_id');
    }

    /**
     * Get the lesson that this discussion belongs to.
     */
    public function lesson()
    {
        return $this->belongsTo(Lesson::class, 'lesson_id', '_id');
    }

    /**
     * Get the author of this discussion.
     */
    public function author()
    {
        return $this->belongsTo(User::class, 'author_id', '_id');
    }

    /**
     * Get the replies for this discussion.
     */
    public function replies()
    {
        return $this->hasMany(DiscussionReply::class, 'discussion_id', '_id');
    }

    /**
     * Scope to get pinned discussions
     */
    public function scopePinned($query)
    {
        return $query->where('is_pinned', true);
    }

    /**
     * Scope to get discussions by course
     */
    public function scopeByCourse($query, $courseId)
    {
        return $query->where('course_id', $courseId);
    }

    /**
     * Scope to get discussions by module
     */
    public function scopeByModule($query, $moduleId)
    {
        return $query->where('module_id', $moduleId);
    }

    /**
     * Scope to get discussions by lesson
     */
    public function scopeByLesson($query, $lessonId)
    {
        return $query->where('lesson_id', $lessonId);
    }

    /**
     * Scope to get discussions by author
     */
    public function scopeByAuthor($query, $authorId)
    {
        return $query->where('author_id', $authorId);
    }

    /**
     * Check if discussion is pinned
     */
    public function isPinned()
    {
        return $this->is_pinned;
    }

    /**
     * Check if discussion is locked
     */
    public function isLocked()
    {
        return $this->is_locked;
    }

    /**
     * Increment view count
     */
    public function incrementViewCount()
    {
        $this->view_count++;
        $this->save();
    }

    /**
     * Update reply count
     */
    public function updateReplyCount()
    {
        $this->reply_count = $this->replies()->count();
        $this->save();
    }

    /**
     * Get the last reply
     */
    public function getLastReplyAttribute()
    {
        return $this->replies()->orderBy('created_at', 'desc')->first();
    }

    /**
     * Convert the model instance to an array.
     */
    public function toArray()
    {
        $array = parent::toArray();
        
        // Convert MongoDB dates to ISO strings
        if (isset($array['last_reply_at']) && $array['last_reply_at'] instanceof \MongoDB\BSON\UTCDateTime) {
            $array['last_reply_at'] = $array['last_reply_at']->toDateTime()->format('c');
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
