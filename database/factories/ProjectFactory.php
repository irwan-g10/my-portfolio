<?php

namespace Database\Factories;

use App\Models\Project;
use App\Models\StatusProject;
use App\Models\TechStack;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Project>
 */
class ProjectFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'title' => 'Project ' . ucfirst(fake()->unique()->words(2, true)),
            'created_date' => fake()->dateTimeBetween('-1 year', 'now'),
            'status_project_id' => StatusProject::inRandomOrder()->value('id') ?? 1,
            'tech_stack_id' => TechStack::inRandomOrder()->value('id') ?? TechStack::factory(),
            'features' => [
                fake()->sentence(4),
                fake()->sentence(5),
                fake()->sentence(4),
            ],
        ];
    }
}
