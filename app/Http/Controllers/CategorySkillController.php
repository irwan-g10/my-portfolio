<?php

namespace App\Http\Controllers;

use App\Models\CategorySkill;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use Throwable;

class CategorySkillController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {

        return Inertia::render('Admin/CategorySkill/index', [
            'category' => CategorySkill::paginate(5),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Admin/CategorySkill/CreateCategorySkill');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        // return $this->handleAPiRequests(function () use ($request) {
        $validate = $request->validate([
            'category_name' => 'required|string|max:255'
        ]);

        CategorySkill::create($validate);
        //     return response()->json([
        //         'status' => 'success',
        //         'message' => 'Category Skill created succesfully',
        //         'data' => $categorySkills
        //     ], 201);
        // }, 'Failed to create category skill');
        return redirect()->route('category-skills.index')->with('success', 'Category Berhasil ditambahkan');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        return Inertia::render('Admin/CategorySkill/edit', [
            'category' => CategorySkill::findOrFail($id)
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        // return $this->handleAPiRequests(function () use ($request, $id) {
        $category = CategorySkill::findOrFail($id);

        $validate = $request->validate([
            'category_name' => 'required|string|max:255'
        ]);

        $category->update($validate);
        return redirect()->route('category-skills.index')->with('success', 'Category Berhasil dirubah');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $category = CategorySkill::findOrFail($id);
        $category->delete();

        return redirect()->route('category-skills.index')->with('success', 'Category Berhasil dirubah');
    }
}
