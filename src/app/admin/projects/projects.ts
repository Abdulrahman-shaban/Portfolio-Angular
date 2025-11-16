import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  standalone: true,
  template: `
    <div class="min-h-screen bg-gray-900 text-gray-300 p-6">
      <h1 class="text-3xl font-bold text-green-400 mb-6">Manage Projects</h1>
      <div class="grid gap-4">
        <div *ngFor="let project of projects" class="bg-gray-800 p-4 rounded-lg flex justify-between items-center">
          <div>
            <h2 class="text-green-400 font-semibold">{{project.name}}</h2>
            <p>{{project.description}}</p>
          </div>
          <div class="flex gap-2">
            <button class="bg-yellow-500 px-3 py-1 rounded hover:bg-yellow-400">Edit</button>
            <button class="bg-red-500 px-3 py-1 rounded hover:bg-red-400">Delete</button>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class Projects {
  projects = [
    { name: 'Kader HR System', description: 'Vue 2 + Vuetify frontend integrated with RESTful APIs.' },
    { name: 'Book Recommendation System', description: 'Developed using Python, TensorFlow, collaborative filtering.' },
    { name: 'Personal Cards', description: 'React + Vite + Tailwind portfolio hosted on GitHub Pages.' }
  ];
}
