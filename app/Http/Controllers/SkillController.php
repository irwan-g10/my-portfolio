<?php

namespace App\Http\Controllers;

use App\Models\CategorySkill;
use App\Models\Icon;
use App\Models\LevelSkill;
use App\Models\Skill;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Pest\Plugins\Only;

class SkillController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Inertia::render('Admin/Skill/Index', [
            'skills' => Skill::with(['icon', 'category', 'level'])->latest()->paginate(5)
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(?string $skillId = null)
    {

        $skill = $skillId ? Skill::with(['icon', 'category', 'level'])->findOrFail($skillId) : null;

        return Inertia::render('Admin/Skill/Create', [
            'category' => CategorySkill::all(),
            'level' => LevelSkill::all(),
            'skills' => $skill
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validate = $request->validate([
            'skill_name' => 'required|string|max:255',
            'category_id' => 'nullable|exists:category_skills,id',
            'level_id' => 'nullable|exists:level_skills,id',
            'percentage' => 'nullable|integer|max:255',
            'icon_source' => 'nullable|string|max:255',
            'icon_type' => 'nullable|string|max:255',
        ]);

        // dd($validate);
        DB::transaction(function () use ($validate) {
            $iconId = null;

            if (!empty($validate['icon_type'] && !empty($validate['icon_source']))) {

                $icon = Icon::create([
                    'icon_name' => "skill-{$validate['skill_name']}",
                    'category' => "Skill",
                    'type' => $validate['icon_type'],
                    'source' => $validate['icon_source'],
                ]);

                $iconId = $icon->id;
            };

            Skill::create([
                'skill_name' => $validate['skill_name'],
                'category_id' => $validate['category_id'],
                'level_id' => $validate['level_id'],
                'percentage' => $validate['percentage'],
                'icon_id' => $iconId,
            ]);
        });

        return redirect()->route('skills.index')->with('success', 'Skill Berhasil ditambahkan');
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
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $skill = Skill::findOrFail($id);

        DB::transaction(function () use ($skill) {
            $iconId = $skill->icon_id;

            $skill->delete();

            if ($iconId) {
                Icon::where('id', $iconId)->delete();
            }

            return redirect()->route('skills.index')->with('sucess', 'Skill Berhasil dihapus');
        });
    }
}
