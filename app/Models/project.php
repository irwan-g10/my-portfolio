<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Project extends Model
{
    use HasFactory;
    protected $fillable = ['title', 'role', 'created_date', 'contributor', 'label', 'demo_url', 'github_url', 'description', 'status_project_id', 'tech_stack_id', 'features', 'thumbnail', 'galleries'];

    protected $casts = [
        'features' => 'array',
        'galleries' => 'array',
        'created_date' => 'date'
    ];

    protected $guarded = ['id'];

    public function skills(): BelongsToMany
    {
        return $this->belongsToMany(Skill::class, 'project_skills')->withTimestamps();
    }
}
