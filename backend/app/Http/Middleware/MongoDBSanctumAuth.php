<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use App\Models\PersonalAccessToken;
use App\Models\User;

class MongoDBSanctumAuth
{
    public function handle(Request $request, Closure $next)
    {
        $token = $request->bearerToken();
        
        \Log::info('MongoDB Sanctum Auth Debug', [
            'token' => $token ? substr($token, 0, 20) . '...' : 'null',
            'url' => $request->url(),
            'method' => $request->method()
        ]);
        
        if (!$token) {
            \Log::warning('No token provided');
            return response()->json(['error' => 'No token provided'], 401);
        }

        // Parse the token format: id|plaintext
        if (strpos($token, '|') === false) {
            \Log::warning('Invalid token format', ['token' => substr($token, 0, 20) . '...']);
            return response()->json(['error' => 'Invalid token format'], 401);
        }

        [$id, $plainText] = explode('|', $token, 2);
        
        \Log::info('Token parsed', [
            'id' => $id,
            'plaintext_length' => strlen($plainText)
        ]);
        
        // Find the token in the database
        $tokenModel = PersonalAccessToken::where('_id', $id)->first();
        if (!$tokenModel) {
            \Log::warning('Token not found in database', ['id' => $id]);
            return response()->json(['error' => 'Token not found'], 401);
        }

        // Verify the token hash
        $hashed = hash('sha256', $plainText);
        if ($tokenModel->token !== $hashed) {
            \Log::warning('Token hash mismatch', [
                'expected' => $tokenModel->token,
                'actual' => $hashed
            ]);
            return response()->json(['error' => 'Invalid token'], 401);
        }

        // Get the user
        $user = User::where('_id', $tokenModel->tokenable_id)->first();
        if (!$user) {
            \Log::warning('User not found', ['tokenable_id' => $tokenModel->tokenable_id]);
            return response()->json(['error' => 'User not found'], 401);
        }

        \Log::info('Authentication successful', [
            'user_id' => $user->_id,
            'user_name' => $user->name,
            'user_role' => $user->role
        ]);

        // Set the user on the request
        $request->setUserResolver(function () use ($user) {
            return $user;
        });

        return $next($request);
    }
}


