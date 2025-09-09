<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Enrollment;
use App\Models\Course;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;

class EnrollmentController extends Controller
{
    /**
     * Get enrollments for the authenticated user
     */
    public function index(Request $request): JsonResponse
    {
        try {
            $user = $request->user();
            
            if (!$user) {
                return response()->json([
                    'success' => false,
                    'message' => 'User not authenticated'
                ], 401);
            }
            
            $enrollments = Enrollment::where('student_id', $user->_id)
                ->with(['course.instructor'])
                ->orderBy('created_at', 'desc')
                ->get();

            return response()->json([
                'success' => true,
                'data' => $enrollments
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error retrieving enrollments: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get a specific enrollment
     */
    public function show(string $id): JsonResponse
    {
        try {
            $user = request()->user();
            
            if (!$user) {
                return response()->json([
                    'success' => false,
                    'message' => 'User not authenticated'
                ], 401);
            }
            
            $enrollment = Enrollment::where('_id', $id)
                ->where('student_id', $user->_id)
                ->with(['course.instructor', 'progress'])
                ->first();

            if (!$enrollment) {
                return response()->json([
                    'success' => false,
                    'message' => 'Enrollment not found'
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data' => $enrollment
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error retrieving enrollment: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Create a new enrollment
     */
    public function store(Request $request): JsonResponse
    {
        try {
            $validator = Validator::make($request->all(), [
                'course_id' => 'required|string|exists:courses,_id',
            ]);

            if ($validator->fails()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Validation failed',
                    'errors' => $validator->errors()
                ], 422);
            }

            $user = $request->user();
            
            if (!$user) {
                return response()->json([
                    'success' => false,
                    'message' => 'User not authenticated'
                ], 401);
            }
            
            $courseId = $request->course_id;

            // Check if already enrolled
            $existingEnrollment = Enrollment::where('student_id', $user->_id)
                ->where('course_id', $courseId)
                ->first();

            if ($existingEnrollment) {
                return response()->json([
                    'success' => false,
                    'message' => 'Already enrolled in this course'
                ], 400);
            }

            // Create enrollment
            $enrollment = Enrollment::create([
                'course_id' => $courseId,
                'student_id' => $user->_id,
                'enrollment_date' => now(),
                'status' => 'active',
                'progress_percentage' => 0,
            ]);

            // Update course student count
            $course = Course::find($courseId);
            if ($course) {
                $course->increment('student_count');
            }

            return response()->json([
                'success' => true,
                'message' => 'Successfully enrolled in course',
                'data' => $enrollment->load('course.instructor')
            ], 201);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error creating enrollment: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Update enrollment status
     */
    public function update(Request $request, string $id): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'status' => 'sometimes|string|in:active,completed,paused',
            'progress_percentage' => 'sometimes|numeric|min:0|max:100',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $user = $request->user();
        
        $enrollment = Enrollment::where('_id', $id)
            ->where('student_id', $user->_id)
            ->first();

        if (!$enrollment) {
            return response()->json([
                'success' => false,
                'message' => 'Enrollment not found'
            ], 404);
        }

        $enrollment->update($request->only(['status', 'progress_percentage']));

        return response()->json([
            'success' => true,
            'message' => 'Enrollment updated successfully',
            'data' => $enrollment->load('course.instructor')
        ]);
    }

    /**
     * Delete enrollment (withdraw from course)
     */
    public function destroy(string $id): JsonResponse
    {
        $user = $request->user();
        
        $enrollment = Enrollment::where('_id', $id)
            ->where('student_id', $user->_id)
            ->first();

        if (!$enrollment) {
            return response()->json([
                'success' => false,
                'message' => 'Enrollment not found'
            ], 404);
        }

        // Update course student count
        $course = Course::find($enrollment->course_id);
        if ($course && $course->student_count > 0) {
            $course->decrement('student_count');
        }

        $enrollment->delete();

        return response()->json([
            'success' => true,
            'message' => 'Successfully withdrawn from course'
        ]);
    }

    /**
     * Get enrollment statistics for the authenticated user
     */
    public function stats(): JsonResponse
    {
        $user = request()->user();
        
        $enrollments = Enrollment::where('student_id', $user->_id);
        
        $stats = [
            'total_enrollments' => $enrollments->count(),
            'active_enrollments' => $enrollments->where('status', 'active')->count(),
            'completed_enrollments' => $enrollments->where('status', 'completed')->count(),
            'average_progress' => $enrollments->avg('progress_percentage') ?? 0,
            'total_courses_completed' => $enrollments->where('status', 'completed')->count(),
        ];

        return response()->json([
            'success' => true,
            'data' => $stats
        ]);
    }
}
