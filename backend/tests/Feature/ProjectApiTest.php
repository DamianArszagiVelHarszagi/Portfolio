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

it('shows a project by slug', function () {
    createProject(['slug' => 'ing-arena', 'title' => 'ING Arena']);

    $response = $this->getJson('/api/projects/ing-arena');

    $response->assertOk();
    $response->assertJsonPath('data.title', 'ING Arena');
    $response->assertJsonPath('data.image', null);
});

it('returns a json 404 for an unknown slug', function () {
    $response = $this->getJson('/api/projects/does-not-exist');

    $response->assertNotFound();
    $response->assertHeader('Content-Type', 'application/json');
});
