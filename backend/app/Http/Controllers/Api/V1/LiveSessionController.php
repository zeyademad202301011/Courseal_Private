<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\LiveSession;
use App\Models\LiveSessionRegistration;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;

class LiveSessionController extends Controller
{
    /**
     * Get all live sessions
     */
    public function index(): JsonResponse
    {
        try {
            $sessions = LiveSession::orderBy('session_date', 'asc')
                ->orderBy('session_time', 'asc')
                ->get();

            return response()->json([
                'success' => true,
                'data' => $sessions,
                'message' => 'Live sessions retrieved successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to retrieve live sessions',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get upcoming live sessions
     */
    public function upcoming(): JsonResponse
    {
        try {
            $sessions = LiveSession::where('session_date', '>=', now()->startOfDay())
                ->orderBy('session_date', 'asc')
                ->orderBy('session_time', 'asc')
                ->get();

            return response()->json([
                'success' => true,
                'data' => $sessions,
                'message' => 'Upcoming live sessions retrieved successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to retrieve upcoming sessions',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get past live sessions
     */
    public function past(): JsonResponse
    {
        try {
            $sessions = LiveSession::where('session_date', '<', now()->startOfDay())
                ->orderBy('session_date', 'desc')
                ->orderBy('session_time', 'desc')
                ->get();

            return response()->json([
                'success' => true,
                'data' => $sessions,
                'message' => 'Past live sessions retrieved successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to retrieve past sessions',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Register for a live session
     */
    public function register(Request $request, $sessionId): JsonResponse
    {
        try {
            $user = $request->user();
            
            if (!$user) {
                return response()->json([
                    'success' => false,
                    'message' => 'User not authenticated'
                ], 401);
            }

            $session = LiveSession::find($sessionId);
            
            if (!$session) {
                return response()->json([
                    'success' => false,
                    'message' => 'Live session not found'
                ], 404);
            }

            // Check if session is full
            if ($session->isFull()) {
                return response()->json([
                    'success' => false,
                    'message' => 'This session is full'
                ], 400);
            }

            // Check if user is already registered
            $existingRegistration = LiveSessionRegistration::where('live_session_id', $sessionId)
                ->where('user_id', $user->_id)
                ->first();

            if ($existingRegistration) {
                return response()->json([
                    'success' => false,
                    'message' => 'You are already registered for this session'
                ], 400);
            }

            DB::beginTransaction();

            // Create registration
            $registration = LiveSessionRegistration::create([
                'live_session_id' => $sessionId,
                'user_id' => $user->_id,
                'user_name' => $user->name,
                'user_email' => $user->email,
                'registered_at' => now(),
            ]);

            // Update session attendees count
            $session->increment('attendees');

            DB::commit();

            return response()->json([
                'success' => true,
                'data' => $registration,
                'message' => 'Successfully registered for the live session'
            ]);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Failed to register for session',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get user's registered sessions
     */
    public function myRegistrations(Request $request): JsonResponse
    {
        try {
            $user = $request->user();
            
            if (!$user) {
                return response()->json([
                    'success' => false,
                    'message' => 'User not authenticated'
                ], 401);
            }

            $registrations = LiveSessionRegistration::where('user_id', $user->_id)
                ->with('liveSession')
                ->orderBy('registered_at', 'desc')
                ->get();

            return response()->json([
                'success' => true,
                'data' => $registrations,
                'message' => 'User registrations retrieved successfully'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to retrieve registrations',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Join a live session
     */
    public function join(Request $request, $sessionId): JsonResponse
    {
        try {
            $user = $request->user();
            
            if (!$user) {
                return response()->json([
                    'success' => false,
                    'message' => 'User not authenticated'
                ], 401);
            }

            $session = LiveSession::find($sessionId);
            
            if (!$session) {
                return response()->json([
                    'success' => false,
                    'message' => 'Live session not found'
                ], 404);
            }

            // Check if user is registered
            $registration = LiveSessionRegistration::where('live_session_id', $sessionId)
                ->where('user_id', $user->_id)
                ->first();

            if (!$registration) {
                return response()->json([
                    'success' => false,
                    'message' => 'You are not registered for this session'
                ], 403);
            }

            // Check if session is live
            if (!$session->is_live) {
                return response()->json([
                    'success' => false,
                    'message' => 'This session is not currently live'
                ], 400);
            }

            return response()->json([
                'success' => true,
                'data' => [
                    'meeting_url' => $session->meeting_url,
                    'meeting_id' => $session->meeting_id,
                    'meeting_password' => $session->meeting_password,
                ],
                'message' => 'Join session details retrieved successfully'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to join session',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}
