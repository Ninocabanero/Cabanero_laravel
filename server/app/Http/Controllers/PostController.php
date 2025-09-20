<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Post;
use Illuminate\Database\Eloquent\Casts\Json;
use Illuminate\Http\JsonResponse;

class PostController extends Controller
{
    public function getAllposts(): JsonResponse
    {
        $posts = Post::all();
        return response()->json($posts);
    }
    public function show($id): JsonResponse
    {
        $posts = Post::findOrFail($id);
        return response()->json($posts);
    }
    public function store(Request $request)
{
    $validated = $request->validate([
        'name' => 'required|string|max:255',
        'title' => 'nullable|string|max:255',
        'content' => 'nullable|string',
    ]);

   $posts = Post::create($validated);

    return response()->json(['message' => 'Created successfully.', 'data' => $posts], 201);
}
}
