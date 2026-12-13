<?php

namespace App\Filament\Resources\Projects\Schemas;

use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TagsInput;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;

class ProjectForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('slug')
                    ->required()
                    ->unique(ignoreRecord: true),
                TextInput::make('title')
                    ->required(),
                Select::make('category')
                    ->options([
                        'Course Project' => 'Course Project',
                        'School Assignment' => 'School Assignment',
                        'Personal Project' => 'Personal Project',
                        'Client Work' => 'Client Work',
                        'Group Project' => 'Group Project',
                    ])
                    ->required(),
                Textarea::make('description')
                    ->required()
                    ->columnSpanFull(),
                TagsInput::make('tools')
                    ->required()
                    ->columnSpanFull(),
                FileUpload::make('image')
                    ->image()
                    ->disk('public')
                    ->directory('works'),
                TextInput::make('alt'),
                TextInput::make('role')
                    ->placeholder('Front-end developer'),
                TextInput::make('team')
                    ->placeholder('Solo, or names'),
                TextInput::make('year')
                    ->placeholder('2025'),
                TextInput::make('duration')
                    ->placeholder('6 weeks'),
                TextInput::make('github_url')
                    ->url(),
                TextInput::make('live_url')
                    ->url(),
                TextInput::make('position')
                    ->required()
                    ->numeric()
                    ->default(0),
                Section::make('Case study')
                    ->description('Optional. The project page only shows this section when at least one field is filled in.')
                    ->columnSpanFull()
                    ->schema([
                        Textarea::make('idea')
                            ->rows(5),
                        Textarea::make('mission')
                            ->rows(5),
                        Textarea::make('result')
                            ->rows(7),
                    ]),
                Section::make('Gallery')
                    ->description('Photos shown on the project page, in this order.')
                    ->columnSpanFull()
                    ->schema([
                        FileUpload::make('gallery')
                            ->image()
                            ->multiple()
                            ->reorderable()
                            ->disk('public')
                            ->directory('works/gallery'),
                    ]),
            ]);
    }
}
