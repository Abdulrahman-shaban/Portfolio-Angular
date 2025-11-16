import { Component } from '@angular/core';

@Component({
  selector: 'app-services',
  standalone: true,
  template: `
    <div class="min-h-screen bg-gray-900 text-gray-300 p-6">
      <h1 class="text-3xl font-bold text-green-400 mb-6">Manage Services</h1>
      <div class="grid gap-4">
        <div *ngFor="let service of services" class="bg-gray-800 p-4 rounded-lg flex justify-between items-center">
          <div>
            <h2 class="text-green-400 font-semibold">{{service.title}}</h2>
            <p>{{service.description}}</p>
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
export class Services {
  services = [
    { title: 'Frontend Development', description: 'Responsive and accessible UIs built with modern frameworks.' },
    { title: 'Performance Optimization', description: 'Reducing load times and improving Core Web Vitals.' },
    { title: 'UI/UX Design', description: 'Creating interfaces that focus on clarity and usability.' },
    { title: 'Version Control', description: 'Efficient collaboration using Git and GitHub workflows.' },
  ];
}
