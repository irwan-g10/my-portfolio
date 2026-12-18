<?php

namespace Database\Factories;

use App\Models\CategorySkill;
use App\Models\LevelSkill;
use App\Models\Skill;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Facades\DB;

/**
 * @extends Factory<Skill>
 */
class SkillFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */

    // protected $model = Skill::class;
    public function definition(): array
    {
        return [
            'skill_name' => 'skill - ' . ucfirst(fake()->unique()->word()),
            'category_id' => CategorySkill::inRandomOrder()->value('id') ?? CategorySkill::factory(),
            'level_id' => LevelSkill::inRandomOrder()->value('id') ?? LevelSkill::factory(),
            'percentage' => fake()->numberBetween(1, 100),
        ];
    }
}
