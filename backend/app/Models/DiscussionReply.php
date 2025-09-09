<?php

namespace App\Models;

class DiscussionReply extends BaseModel
{
    protected $collection = 'discussion_replies';
    protected $fillable = [
        'discussion_id',
        'author_id',
        'content',
        'parent_reply_id',
        'is_solution',
        'like_count',
        'created_at',
        'updated_at'
    ];
    
    protected $casts = [
        'is_solution' => 'boolean',
        'like_count' => 'integer',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get the discussion that this reply belongs to.
     */
    public function discussion()
    {
        return $this->belongsTo(Discussion::class, 'discussion_id', '_id');
    }

    /**
     * Get the author of this reply.
     */
    public function author()
    {
        return $this->belongsTo(User::class, 'author_id', '_id');
    }

    /**
     * Get the parent reply (for nested replies).
     */
    public function parentReply()
    {
        return $this->belongsTo(DiscussionReply::class, 'parent_reply_id', '_id');
    }

    /**
     * Get the child replies (for nested replies).
     */
    public function childReplies()
    {
        return $this->hasMany(DiscussionReply::class, 'parent_reply_id', '_id');
    }

    /**
     * Scope to get solution replies
     */
    public function scopeSolutions($query)
    {
        return $query->where('is_solution', true);
    }

    /**
     * Scope to get replies by discussion
     */
    public function scopeByDiscussion($query, $discussionId)
    {
        return $query->where('discussion_id', $discussionId);
    }

    /**
     * Scope to get replies by author
     */
    public function scopeByAuthor($query, $authorId)
    {
        return $query->where('author_id', $authorId);
    }

    /**
     * Check if reply is a solution
     */
    public function isSolution()
    {
        return $this->is_solution;
    }

    /**
     * Mark reply as solution
     */
    public function markAsSolution()
    {
        $this->is_solution = true;
        $this->save();
    }

    /**
     * Increment like count
     */
    public function incrementLikeCount()
    {
        $this->like_count++;
        $this->save();
    }

    /**
     * Decrement like count
     */
    public function decrementLikeCount()
    {
        $this->like_count = max(0, $this->like_count - 1);
        $this->save();
    }

    /**
     * Check if reply has children
     */
    public function hasChildren()
    {
        return $this->childReplies()->count() > 0;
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
