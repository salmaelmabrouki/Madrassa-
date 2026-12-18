<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $users = [
            ['name' => 'Eleve', 'email' => 'eleve@madrassa.test', 'role' => 'eleve'],
            ['name' => 'Formateur', 'email' => 'formateur@madrassa.test', 'role' => 'formateur'],
            ['name' => 'Comptable', 'email' => 'comptable@madrassa.test', 'role' => 'comptable'],
            ['name' => 'Directeur', 'email' => 'directeur@madrassa.test', 'role' => 'directeur'],
            ['name' => 'Admin', 'email' => 'admin@madrassa.test', 'role' => 'admin'],
        ];

        foreach ($users as $user) {
            User::updateOrCreate(
                ['email' => $user['email']],
                [
                    'name' => $user['name'],
                    'role' => $user['role'],
                    'password' => Hash::make('password123'),
                ]
            );
        }
    }
}
