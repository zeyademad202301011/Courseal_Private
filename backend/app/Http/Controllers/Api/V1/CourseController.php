<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Course;
use App\Models\Module;
use App\Models\Lesson;
use App\Models\Enrollment;
use App\Models\Review;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;

class CourseController extends Controller
{
    /**
     * Display a listing of courses.
     */
    public function index(Request $request): JsonResponse
    {
        try {
            $query = Course::with(['instructor', 'institution']);

            // Apply filters
            if ($request->has('category')) {
                $query->byCategory($request->category);
            }

            if ($request->has('difficulty')) {
                $query->byDifficulty($request->difficulty);
            }

            if ($request->has('instructor')) {
                $query->byInstructor($request->instructor);
            }

            if ($request->has('search')) {
                $search = $request->search;
                $query->where(function ($q) use ($search) {
                    $q->where('title', 'like', "%{$search}%")
                      ->orWhere('description', 'like', "%{$search}%");
                });
            }

            // Only show published courses
            $query->published();

            // Apply sorting
            $sortBy = $request->get('sort_by', 'created_at');
            $sortOrder = $request->get('sort_order', 'desc');
            $query->orderBy($sortBy, $sortOrder);

            $courses = $query->paginate($request->get('per_page', 12));

            // Debug: Log the first course's _id
            if ($courses->count() > 0) {
                $firstCourse = $courses->first();
                \Log::info('First course _id: ' . $firstCourse->_id);
                \Log::info('First course title: ' . $firstCourse->title);
            }

            return response()->json([
                'success' => true,
                'data' => $courses,
                'message' => 'Courses retrieved successfully'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error retrieving courses: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Display the specified course.
     */
    public function show(Request $request, $id): JsonResponse
    {
        try {
            // Log the ID being searched for
            \Log::info('Searching for course with ID: ' . $id);
            \Log::info('ID type: ' . gettype($id));
            
            $course = Course::find($id);

            \Log::info('Course found: ' . ($course ? 'Yes' : 'No'));
            
            if ($course) {
                \Log::info('Course details', [
                    'id' => $course->_id ?? 'null',
                    'title' => $course->title ?? 'null',
                    'description' => isset($course->description) ? 'present' : 'null',
                    'price' => $course->price ?? 'null'
                ]);
            }
            
            if (!$course) {
                // Try to find by _id field explicitly for MongoDB
                $course = Course::where('_id', $id)->first();
                
                \Log::info('Course found by _id: ' . ($course ? 'Yes' : 'No'));
                
                if (!$course) {
                    // Try to find by string representation of ObjectId
                    try {
                        $course = Course::where('_id', new \MongoDB\BSON\ObjectId($id))->first();
                        \Log::info('Course found by ObjectId: ' . ($course ? 'Yes' : 'No'));
                    } catch (\Exception $e) {
                        \Log::info('ObjectId conversion failed: ' . $e->getMessage());
                    }
                    
                    if (!$course) {
                        return response()->json([
                            'success' => false,
                            'message' => 'Course not found',
                            'debug' => [
                                'searched_id' => $id,
                                'id_type' => gettype($id),
                                'total_courses' => Course::count()
                            ]
                        ], 404);
                    }
                }
            }

            // Check if user is enrolled (if authenticated)
            $isEnrolled = false;
            try {
                $user = $request->user();
                \Log::info('User check', ['user' => $user ? 'found' : 'null']);
                if ($user) {
                    \Log::info('Checking enrollment', ['user_id' => $user->_id, 'course_id' => $id]);
                    // Use direct query instead of relationship to avoid potential issues
                    $isEnrolled = \App\Models\Enrollment::where('course_id', $id)
                        ->where('student_id', $user->_id)
                        ->exists();
                    \Log::info('Enrollment check result', ['is_enrolled' => $isEnrolled]);
                }
            } catch (\Exception $e) {
                \Log::error('Error accessing user', ['error' => $e->getMessage()]);
            }

            \Log::info('Preparing response');
            
            // Return a simple response first to test
            return response()->json([
                'success' => true,
                'data' => array_merge($course->toArray(), [
                    'id' => $course->_id,
                    'is_enrolled' => $isEnrolled
                ]),
                'message' => 'Course retrieved successfully'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error retrieving course: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Store a newly created course.
     */
    public function store(Request $request): JsonResponse
    {
        try {
            $validator = Validator::make($request->all(), [
                'title' => 'required|string|max:255',
                'description' => 'required|string',
                'category' => 'required|string|max:100',
                'difficulty_level' => 'required|in:beginner,intermediate,advanced',
                'duration' => 'required|integer|min:1',
                'price' => 'required|numeric|min:0',
                'prerequisites' => 'array',
                'learning_objectives' => 'array',
                'target_audience' => 'array',
                'language' => 'required|string|max:50',
                'certificate_available' => 'boolean',
                'max_students' => 'integer|min:1',
                'thumbnail' => 'nullable|string',
                'banner_image' => 'nullable|string',
            ]);

            if ($validator->fails()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Validation failed',
                    'errors' => $validator->errors()
                ], 422);
            }

            $course = new Course($request->all());
            $course->instructor_id = auth()->id();
            $course->slug = Str::slug($request->title);
            $course->status = 'draft';
            $course->is_published = false;
            $course->is_featured = false;
            $course->enrollment_count = 0;
            $course->rating = 0;
            $course->review_count = 0;
            $course->save();

            return response()->json([
                'success' => true,
                'data' => $course,
                'message' => 'Course created successfully'
            ], 201);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error creating course: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Update the specified course.
     */
    public function update(Request $request, $id): JsonResponse
    {
        try {
            $course = Course::find($id);

            if (!$course) {
                return response()->json([
                    'success' => false,
                    'message' => 'Course not found'
                ], 404);
            }

            // Check if user is the instructor or admin
            $user = $request->user();
            if (!$user->isAdmin() && $course->instructor_id !== $user->_id) {
                return response()->json([
                    'success' => false,
                    'message' => 'Unauthorized to update this course'
                ], 403);
            }

            $validator = Validator::make($request->all(), [
                'title' => 'sometimes|required|string|max:255',
                'description' => 'sometimes|required|string',
                'category' => 'sometimes|required|string|max:100',
                'difficulty_level' => 'sometimes|required|in:beginner,intermediate,advanced',
                'duration' => 'sometimes|required|integer|min:1',
                'price' => 'sometimes|required|numeric|min:0',
                'prerequisites' => 'sometimes|array',
                'learning_objectives' => 'sometimes|array',
                'target_audience' => 'sometimes|array',
                'language' => 'sometimes|required|string|max:50',
                'certificate_available' => 'sometimes|boolean',
                'max_students' => 'sometimes|integer|min:1',
                'thumbnail' => 'sometimes|nullable|string',
                'banner_image' => 'sometimes|nullable|string',
                'is_published' => 'sometimes|boolean',
                'is_featured' => 'sometimes|boolean',
            ]);

            if ($validator->fails()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Validation failed',
                    'errors' => $validator->errors()
                ], 422);
            }

            $course->update($request->all());

            if ($request->has('title')) {
                $course->slug = Str::slug($request->title);
                $course->save();
            }

            return response()->json([
                'success' => true,
                'data' => $course,
                'message' => 'Course updated successfully'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error updating course: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Remove the specified course.
     */
    public function destroy(Request $request, $id): JsonResponse
    {
        try {
            $course = Course::find($id);

            if (!$course) {
                return response()->json([
                    'success' => false,
                    'message' => 'Course not found'
                ], 404);
            }

            // Check if user is the instructor or admin
            $user = $request->user();
            if (!$user->isAdmin() && $course->instructor_id !== $user->_id) {
                return response()->json([
                    'success' => false,
                    'message' => 'Unauthorized to delete this course'
                ], 403);
            }

            // Check if course has enrollments
            if ($course->enrollments()->count() > 0) {
                return response()->json([
                    'success' => false,
                    'message' => 'Cannot delete course with existing enrollments'
                ], 400);
            }

            $course->delete();

            return response()->json([
                'success' => true,
                'message' => 'Course deleted successfully'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error deleting course: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get course filter options.
     */
    public function getFilterOptions(): JsonResponse
    {
        try {
            $categories = Course::distinct('category')->pluck('category')->filter();
            $difficultyLevels = ['beginner', 'intermediate', 'advanced'];
            $languages = Course::distinct('language')->pluck('language')->filter();

            return response()->json([
                'success' => true,
                'data' => [
                    'categories' => $categories,
                    'difficulty_levels' => $difficultyLevels,
                    'languages' => $languages,
                ],
                'message' => 'Filter options retrieved successfully'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error retrieving filter options: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Enroll in a course.
     */
    public function enroll(Request $request, $id): JsonResponse
    {
        try {
            $user = $request->user();
            \Log::info('Enrollment attempt', [
                'user_id' => $user?->_id,
                'user_role' => $user?->role,
                'course_id' => $id,
                'is_authenticated' => $request->user() !== null
            ]);
            
            if (!$user) {
                return response()->json([
                    'success' => false,
                    'message' => 'User not authenticated'
                ], 401);
            }
            
            if ($user->role !== 'student') {
                return response()->json([
                    'success' => false,
                    'message' => 'Only students can enroll in courses'
                ], 403);
            }
            
            $course = Course::find($id);

            if (!$course) {
                return response()->json([
                    'success' => false,
                    'message' => 'Course not found'
                ], 404);
            }

            if (!$course->is_published) {
                return response()->json([
                    'success' => false,
                    'message' => 'Course is not available for enrollment'
                ], 400);
            }

            // Check if already enrolled
            $existingEnrollment = Enrollment::where('course_id', $id)
                ->where('student_id', $user->_id)
                ->first();

            \Log::info('Duplicate check', [
                'user_id' => $user->_id,
                'course_id' => $id,
                'existing_enrollment' => $existingEnrollment ? $existingEnrollment->_id : 'none'
            ]);

            if ($existingEnrollment) {
                return response()->json([
                    'success' => false,
                    'message' => 'Already enrolled in this course'
                ], 400);
            }

            // Check if course is full
            if ($course->max_students && $course->enrollment_count >= $course->max_students) {
                return response()->json([
                    'success' => false,
                    'message' => 'Course is full'
                ], 400);
            }

            $enrollment = new Enrollment([
                'course_id' => $id,
                'student_id' => $user->_id,
                'instructor_id' => $course->instructor_id,
                'enrollment_date' => now(),
                'status' => 'active',
                'progress_percentage' => 0,
            ]);

            $enrollment->save();

            // Update course enrollment count
            $course->increment('enrollment_count');

            return response()->json([
                'success' => true,
                'data' => $enrollment,
                'message' => 'Successfully enrolled in course'
            ], 201);

        } catch (\Exception $e) {
            \Log::error('Enrollment error', [
                'user_id' => $user?->_id,
                'course_id' => $id,
                'error' => $e->getMessage()
            ]);
            
            // Check if it's a duplicate key error
            if (strpos($e->getMessage(), 'E11000') !== false || strpos($e->getMessage(), 'duplicate key') !== false) {
                return response()->json([
                    'success' => false,
                    'message' => 'You are already enrolled in this course'
                ], 400);
            }
            
            return response()->json([
                'success' => false,
                'message' => 'Error enrolling in course: ' . $e->getMessage()
            ], 500);
        }
    }
}
