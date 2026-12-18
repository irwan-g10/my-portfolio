<?php

namespace Database\Factories;

use App\Models\CategorySkill;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<CategorySkill>
 */
class CategorySkillFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    // protected $model = CategorySkill::class;

    public function definition(): array
    {
        return [
            'category_name' => 'category-' . fake()->unique()->slug(2),
        ];
    }
}
