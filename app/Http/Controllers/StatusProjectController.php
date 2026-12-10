<?php

namespace App\Http\Controllers;

use App\Models\StatusProject;
use Illuminate\Http\Request;
use Inertia\Inertia;

class StatusProjectController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Inertia::render('Admin/StatusProject/StatusProject', ['statusProject' => StatusProject::paginate(5)]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Admin/StatusProject/CreateStatusProject');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validate = $request->validate([
            'status_name' => 'required|string|max:255',
        ]);

        StatusProject::create($validate);


        return redirect()->route('status-projects.index')->with('success', 'Status Project created successfully.');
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
        return Inertia::render('Admin/StatusProject/edit', [
            'status' => StatusProject::findOrFail($id)
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $status = StatusProject::findOrFail($id);
        $validate = $request->validate([
            'status_name' => 'string|required|max:255'
        ]);

        $status->update($validate);
        return redirect()->route('status-projects.index')->with('success', 'Status Project updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $techStack = StatusProject::findOrFail($id);
        $techStack->delete();

        return redirect()->route('status-projects.index')->with('success', 'Status deleted successfully.');
    }
}
