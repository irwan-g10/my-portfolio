<?php

namespace App\Http\Controllers;

use App\Models\LevelSkill;
use Illuminate\Http\Request;
use Inertia\Inertia;

class LevelSkillController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        return Inertia::render('Admin/LevelSkill/index', [
            'level' => LevelSkill::paginate(5),
        ]);
        // return $this->handleGetAllAPiRequests(
        //     model: LevelSkill::class,
        //     searchCol: 'level_name',
        //     request: $request
        // );
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        // dd('halo');
        return Inertia::render('Admin/LevelSkill/CreateLevelSkill');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validate = $request->validate([
            'level_name' => 'string|required|max:255'
        ]);

        LevelSkill::create($validate);

        return redirect()->route('level-skills.index')->with('Success', 'Level Created Succesfully');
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
        return Inertia::render('Admin/LevelSkill/edit', [
            'level' => LevelSkill::findOrFail($id)
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $level = LevelSkill::findOrFail($id);

        $validate = $request->validate([
            'level_name' => 'required|string|max:255'
        ]);

        $level->update($validate);

        return redirect()->route('level-skills.index')->with('Success', 'Level updated Succesfully');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $level = LevelSkill::findOrFail($id);

        $level->delete();

        return redirect()->route('level-skills.index')->with('Success', 'Level deleted Succesfully');
        //
    }
}
