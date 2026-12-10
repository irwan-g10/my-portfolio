<?php

namespace App\Http\Controllers;

use App\Models\Icon;
use App\Models\TechStack;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class TechStackController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Inertia::render('Admin/TechStack/TechStack', ['techStacks' => TechStack::with('icon')->paginate(5)]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {


        return Inertia::render('Admin/TechStack/CreateTechStack');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validate = $request->validate([
            'tech_stack_name' => 'required|string|max:255',
            'job_desc' => 'nullable|string',
            'description' => 'nullable|string',
            'icon_type' => 'nullable|string',
            'icon_source' => 'nullable|string',

        ]);

        DB::transaction(function () use ($validate) {
            $iconId = null;

            if (!empty($validate['icon_type']) && !empty($validate['icon_source'])) {

                $icon = Icon::create([
                    'icon_name' => "tech_stack-{$validate['tech_stack_name']}",
                    'type' => $validate['icon_type'],
                    'source' => $validate['icon_source'],
                    'category' => 'Tech Stack'
                ]);

                $iconId = $icon->id;
            }

            TechStack::create([
                'tech_stack_name' => $validate['tech_stack_name'],
                'job_desc' => $validate['job_desc'],
                'description' => $validate['description'],
                'icon_id' => $icon->id,
            ]);
        });

        return redirect()->route('tech-stacks.index')->with('success', 'Tech Stack created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id) {}

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Request $request, string $id)
    {
        return Inertia::render('Admin/TechStack/edit', ['techStack' => TechStack::with('icon')->findOrFail($id)]);

        // $validate = $request->validate([
        //     'title' => 'required|string|max:255',
        //     'job_desc' => 'nullable|string',
        //     'description' => 'nullable|string',
        // ]);

        // $project = TechStack::findOrFail($id);
        // $project->update($validate);

        // return redirect()->route('tech-stacks.index')->with('success', 'Tech Stack updated successfully.');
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
        $techStack = TechStack::findOrFail($id);
        $techStack->delete();

        return redirect()->route('tech-stacks.index')->with('success', 'Tech Stack deleted successfully.');
    }
}
