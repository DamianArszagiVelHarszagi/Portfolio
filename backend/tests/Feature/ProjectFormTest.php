<?php

use App\Filament\Resources\Projects\Pages\CreateProject;
use App\Filament\Resources\Projects\Pages\EditProject;
use App\Models\Project;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Livewire\Livewire;

uses(RefreshDatabase::class);

beforeEach(function () {
    $this->actingAs(User::factory()->create());
});

function validFormData(array $overrides = []): array
{
    $data = [
        'slug' => 'ing-arena',
        'title' => 'ING Arena',
        'category' => 'School Assignment',
        'description' => 'Website about ING Arena.',
        'tools' => ['Typescript', 'React.js'],
        'position' => 3,
    ];

    return array_merge($data, $overrides);
}

it('creates a project', function () {
    Livewire::test(CreateProject::class)
        ->fillForm(validFormData())
        ->call('create')
        ->assertHasNoFormErrors();

    $project = Project::where('slug', 'ing-arena')->first();

    expect($project->title)->toBe('ING Arena');
    expect($project->tools)->toBe(['Typescript', 'React.js']);
});

it('rejects a slug that is already used', function () {
    createProject(['slug' => 'ing-arena']);

    Livewire::test(CreateProject::class)
        ->fillForm(validFormData())
        ->call('create')
        ->assertHasFormErrors(['slug' => 'unique']);
});

it('keeps its own slug when a project is edited', function () {
    $project = createProject(['slug' => 'ing-arena']);

    Livewire::test(EditProject::class, ['record' => $project->getRouteKey()])
        ->fillForm(['title' => 'ING Arena Brussels'])
        ->call('save')
        ->assertHasNoFormErrors();

    expect($project->fresh()->title)->toBe('ING Arena Brussels');
});

it('requires the basic project fields', function () {
    Livewire::test(CreateProject::class)
        ->fillForm(validFormData(['slug' => '', 'title' => '', 'description' => '']))
        ->call('create')
        ->assertHasFormErrors(['slug' => 'required', 'title' => 'required', 'description' => 'required']);
});
