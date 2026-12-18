<?php

namespace App\Http\Controllers;

use App\Models\Project;
use App\Models\Skill;
use App\Models\StatusProject;
use App\Models\TechStack;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProjectController extends Controller
{

    public function index()
    {
        return Inertia::render('Admin/Project/Index', [
            'projects' => Project::with('skills')->paginate(5),
            'techStacks' => TechStack::with('icon')->paginate(5),
            'statusProjects' => StatusProject::paginate(5)
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Admin/Project/Create', ['skills' => Skill::latest()->get(), 'statusProject' => StatusProject::all(), 'techStack' => TechStack::all()]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validate = $request->validate([
            'title' => 'required|string|max:255',
            'role' => 'nullable|string',
            'created_date' => 'nullable|string',
            'contributor' => 'nullable|string',
            'label' => 'nullable|string',
            'demo_url' => 'nullable|string',
            'github_url' => 'nullable|string',
            'description' => 'nullable|string',
            'status_project_id' => 'nullable|exists:status_projects,id',
            'tech_stack_id' => 'nullable|exists:tech_stacks,id',
            'features' => 'nullable|array',
            'thumbnail' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048',
            'galleries' => 'nullable|array',
            'galleries.*' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048',
            'skills' => 'nullable|array',
            'skills.*' => 'exists:skills,id',

        ]);

        $thumbnailPath = null;
        if ($request->hasFile('thumbnail')) {
            $file = $request->file('thumbnail');
            $filename = 'thumbnail_' . time() . '-' . uniqid() . '.' . $file->getClientOriginalExtension();
            $thumbnailPath = $file->storeAs('projects/thumbnail', $filename, 'public');;
        }

        $galeryItems = [];
        if ($request->hasFile('galleries')) {
            foreach ($request->file('galleries') as $file) {
                $filename = 'galery_' . time() . '-' . uniqid() . '.' . $file->getClientOriginalExtension();
                $path = $file->storeAs('projects/galery', $filename, 'public');

                $galeryItems[] = [
                    'path' => $path,
                ];
            }
        }

        $projectData = collect($validate)
            ->except(['skills', 'galleries', 'thumbnail'])
            ->merge([
                'thumbnail' => $thumbnailPath,
                'galleries' => $galeryItems,
            ])
            ->toArray();

        $project = Project::create($projectData);

        if ($request->has('skills')) {
            $project->skills()->sync($validate['skills'] ?? []);
        }

        // dd($galeryItems);


        return redirect()->route('projects.index')->with('success', 'Project berhasil ditambahkan!');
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
        //
    }
}
