<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use App\Models\User;

Route::get('/health', function () {
    return response()->json([
        'status' => 'ok',
        'service' => 'laravel-api',
    ]);
});

Route::get('/users', function () {
    return User::query()
        ->select('id', 'name', 'email', 'role')
        ->orderBy('id')
        ->get();
});

Route::post('/login', function (Request $request) {
    $credentials = $request->validate([
        'email' => ['required', 'string'],
        'password' => ['required', 'string'],
    ]);

    $identifier = strtolower($credentials['email']);
    $user = User::query()
        ->whereRaw('LOWER(email) = ?', [$identifier])
        ->orWhere('role', $identifier)
        ->first();

    if (!$user || !Hash::check($credentials['password'], $user->password)) {
        return response()->json(['message' => 'Invalid email or password.'], 401);
    }

    return response()->json([
        'user' => [
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'role' => $user->role,
        ],
        'dashboard' => '/dashboard/' . $user->role,
    ]);
});
