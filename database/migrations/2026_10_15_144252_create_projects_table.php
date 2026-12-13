<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('projects', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('label')->nullable();
            $table->boolean('is_featured')->default(false);
            $table->string('role')->nullable();
            $table->date('created_date')->nullable();
            $table->string('contributor')->nullable();
            $table->string('demo_url')->nullable();
            $table->string('github_url')->nullable();
            $table->text('description')->nullable();


            $table->string('status_project_id')
                ->nullable()
                ->constrained('status_projects')
                ->nullOnDelete();

            $table->string('tech_stack_id')
                ->nullable()
                ->constained('tech_stacks')
                ->nullOnDelete();

            // $table->json('skills')->nullable();
            $table->json('features')->nullable();
            $table->string('thumbnail')->nullable();
            $table->json('galleries')->nullable();

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('projects');
    }
};
