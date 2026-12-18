<?php

namespace Database\Seeders;

use App\Models\CategorySkill;
use App\Models\LevelSkill;
use App\Models\Project;
use App\Models\Skill;
use App\Models\StatusProject;
use App\Models\TechStack;
use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();
        CategorySkill::factory(10)->create();

        $levels = ['beginner', 'intermediate', 'advance', 'expert'];

        foreach ($levels as $level) {
            LevelSkill::create([
                'level_name' => $level, // ganti 'name' sesuai nama kolom di tabelmu
            ]);
        }
        Skill::factory(15)->create();

        $statuses = ['Completed', 'In Progress', 'Draft', 'On Hold', 'Archived'];

        foreach ($statuses as $status) {
            StatusProject::create([
                'status_name' => $status
            ]);
        }
        TechStack::factory(5)->create();
        $skillIds = Skill::pluck('id');

        Project::factory(10)->create()->each(
            function (Project $project) use ($skillIds) {
                if ($skillIds->isNotEmpty()) {
                    $project->skills()->sync(
                        $skillIds->random(min(3, $skillIds->count()))->all()
                    );
                }
            }
        );
    }
}
