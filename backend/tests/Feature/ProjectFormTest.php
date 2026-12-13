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

it('creates a project with a case study', function () {
    Livewire::test(CreateProject::class)
        ->fillForm(validFormData([
            'idea' => 'The idea.',
            'mission' => 'The mission.',
            'result' => 'The result.',
        ]))
        ->call('create')
        ->assertHasNoFormErrors();

    $project = Project::where('slug', 'ing-arena')->first();

    expect($project->idea)->toBe('The idea.');
    expect($project->mission)->toBe('The mission.');
    expect($project->result)->toBe('The result.');
});

it('creates a project without a case study', function () {
    Livewire::test(CreateProject::class)
        ->fillForm(validFormData())
        ->call('create')
        ->assertHasNoFormErrors();

    expect(Project::where('slug', 'ing-arena')->first()->idea)->toBeNull();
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
        ->fillForm(['mission' => 'Updated mission.'])
        ->call('save')
        ->assertHasNoFormErrors();

    expect($project->fresh()->mission)->toBe('Updated mission.');
});

it('requires the basic project fields', function () {
    Livewire::test(CreateProject::class)
        ->fillForm(validFormData(['slug' => '', 'title' => '', 'description' => '']))
        ->call('create')
        ->assertHasFormErrors(['slug' => 'required', 'title' => 'required', 'description' => 'required']);
});
