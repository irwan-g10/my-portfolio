<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Skill extends Model
{
    use HasFactory;

    protected $fillable = ['skill_name', 'category_id', 'level_id', 'percentage', 'icon_id'];

    protected $guarded = ['id'];

    public function projects(): BelongsToMany
    {
        return $this->belongsToMany(Project::class, 'project_skills')->withTimestamps();
    }
    public function icon(): BelongsTo
    {
        return $this->belongsTo(Icon::class);
    }
    public function category(): BelongsTo
    {
        return $this->belongsTo(CategorySkill::class);
    }
    public function level(): BelongsTo
    {
        return $this->belongsTo(LevelSkill::class);
    }
}
