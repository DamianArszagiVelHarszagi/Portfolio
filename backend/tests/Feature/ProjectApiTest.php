<?php

use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

it('lists projects ordered by position', function () {
    createProject(['slug' => 'second', 'position' => 2]);
    createProject(['slug' => 'first', 'position' => 1]);

    $response = $this->getJson('/api/projects');

    $response->assertOk();
    expect($response->json('data.0.slug'))->toBe('first');
    expect($response->json('data.1.slug'))->toBe('second');
});

it('shows a project by slug with its case study and gallery', function () {
    createProject([
        'slug' => 'ing-arena',
        'idea' => 'The idea.',
        'mission' => 'The mission.',
        'result' => 'The result.',
        'gallery' => ['works/gallery/photo-1.webp', 'works/gallery/photo-2.webp'],
    ]);

    $response = $this->getJson('/api/projects/ing-arena');

    $response->assertOk();
    $response->assertJsonPath('data.idea', 'The idea.');
    $response->assertJsonPath('data.mission', 'The mission.');
    $response->assertJsonPath('data.result', 'The result.');
    expect($response->json('data.gallery'))->toHaveCount(2);
    expect($response->json('data.gallery.0'))->toEndWith('/storage/works/gallery/photo-1.webp');
});

it('returns an empty gallery when a project has no photos', function () {
    createProject();

    $response = $this->getJson('/api/projects/tankcalc');

    $response->assertJsonPath('data.gallery', []);
    $response->assertJsonPath('data.idea', null);
});

it('returns a json 404 for an unknown slug', function () {
    $response = $this->getJson('/api/projects/does-not-exist');

    $response->assertNotFound();
    $response->assertHeader('Content-Type', 'application/json');
});
