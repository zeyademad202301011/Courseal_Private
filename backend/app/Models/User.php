<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use MongoDB\Laravel\Auth\User as Authenticatable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use App\Models\PersonalAccessToken;
use Illuminate\Support\Str;

class User extends Authenticatable
{
    use HasFactory, Notifiable, HasApiTokens;

    protected $connection = 'mongodb';
    protected $collection = 'users';

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'email',
        'password',
        'role',
        'email_verified_at',
        // Extended profile fields
        'title',
        'phone',
        'location',
        'bio',
        'linkedin',
        'github',
        'website',
        'profilePhoto',
        'skills',
        'experiences',
        'education',
        'certificates',
        'projects',
        // Courseal specific fields
        'institution_name',
        'institution_logo',
        'instructor_bio',
        'specializations',
        'teaching_experience',
        'student_count',
        'course_count',
        'average_rating',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'skills' => 'array',
            'experiences' => 'array',
            'education' => 'array',
            'certificates' => 'array',
            'projects' => 'array',
            'specializations' => 'array',
            'teaching_experience' => 'array',
            'student_count' => 'integer',
            'course_count' => 'integer',
            'average_rating' => 'float',
        ];
    }
    /**
     * Override tokens relationship to point to Mongo collection.
     */
    public function tokens()
    {
        return $this->hasMany(PersonalAccessToken::class, 'tokenable_id');
    }

    /**
     * Get the courses created by this instructor.
     */
    public function courses()
    {
        return $this->hasMany(Course::class, 'instructor_id', '_id');
    }

    /**
     * Get the courses for this institution.
     */
    public function institutionCourses()
    {
        return $this->hasMany(Course::class, 'institution_id', '_id');
    }

    /**
     * Get the enrollments for this student.
     */
    public function enrollments()
    {
        return $this->hasMany(Enrollment::class, 'student_id', '_id');
    }

    /**
     * Get the progress records for this student.
     */
    public function progress()
    {
        return $this->hasMany(Progress::class, 'student_id', '_id');
    }

    /**
     * Get the reviews written by this student.
     */
    public function reviews()
    {
        return $this->hasMany(Review::class, 'student_id', '_id');
    }

    /**
     * Get the discussions created by this user.
     */
    public function discussions()
    {
        return $this->hasMany(Discussion::class, 'author_id', '_id');
    }

    /**
     * Get the discussion replies by this user.
     */
    public function discussionReplies()
    {
        return $this->hasMany(DiscussionReply::class, 'author_id', '_id');
    }

    /**
     * Check if user is a student
     */
    public function isStudent()
    {
        return $this->role === 'student';
    }

    /**
     * Check if user is an instructor
     */
    public function isInstructor()
    {
        return $this->role === 'instructor';
    }

    /**
     * Check if user is an institution
     */
    public function isInstitution()
    {
        return $this->role === 'institution';
    }

    /**
     * Check if user is an admin
     */
    public function isAdmin()
    {
        return $this->role === 'admin';
    }

    /**
     * Get the total number of students taught by this instructor
     */
    public function getTotalStudentsAttribute()
    {
        return $this->courses()->with('enrollments')->get()->sum(function ($course) {
            return $course->enrollments->count();
        });
    }

    /**
     * Get the average rating for this instructor
     */
    public function getAverageRatingAttribute()
    {
        return $this->courses()->with('reviews')->get()->avg(function ($course) {
            return $course->reviews->avg('rating');
        }) ?? 0;
    }

    /**
     * Create a Sanctum-compatible personal access token stored in MongoDB.
     */
    public function issueToken(string $name = 'api', array $abilities = ['*']): array
    {
        $plainText = Str::random(40);
        $hashed = hash('sha256', $plainText);

        $token = new PersonalAccessToken();
        $token->forceFill([
            'name' => $name,
            'token' => $hashed,
            'abilities' => $abilities,
            'tokenable_type' => static::class,
            'tokenable_id' => (string) $this->_id,
        ]);
        
        // Save the token first to get the _id
        $token->save();
        
        // Refresh the model to ensure _id is loaded
        $token->refresh();
        
        // Now get the _id after saving
        $accessTokenId = (string) $token->_id;
        
        // Debug: check if _id is set
        if (empty($accessTokenId)) {
            // Try alternative approach - get the token from database
            $savedToken = PersonalAccessToken::where('token', $hashed)->first();
            if ($savedToken) {
                $accessTokenId = (string) $savedToken->_id;
            } else {
                // Last resort - use a timestamp-based ID
                $accessTokenId = time() . '_' . Str::random(10);
                $token->_id = $accessTokenId;
                $token->save();
            }
        }
        
        return [
            'model' => $token,
            'plainTextToken' => $accessTokenId.'|'.$plainText,
        ];
    }
}
