<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class   TechStack extends Model
{
    protected $fillable = ['tech_stack_name', 'job_desc', 'description', 'icon_id'];
    protected $guarded = ['id'];
    use HasFactory;

    public function icon()
    {
        return $this->belongsTo(Icon::class);
    }
}
