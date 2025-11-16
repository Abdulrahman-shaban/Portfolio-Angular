import { Component } from '@angular/core';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  template: `
    <div class="min-h-screen bg-gray-900 text-gray-300 p-6">
      <h1 class="text-3xl font-bold text-green-400 mb-6">Admin Dashboard</h1>
      <div class="grid gap-6 md:grid-cols-3">
        <a routerLink="/admin/projects" class="bg-gray-800 p-4 rounded-lg hover:bg-gray-700 transition text-center">
          <h2 class="text-green-400 font-semibold mb-2">Manage Projects</h2>
          <p>View, add, edit or delete projects.</p>
        </a>
        <a routerLink="/admin/services" class="bg-gray-800 p-4 rounded-lg hover:bg-gray-700 transition text-center">
          <h2 class="text-green-400 font-semibold mb-2">Manage Services</h2>
          <p>Update services displayed on portfolio.</p>
        </a>
        <a routerLink="/admin/contact" class="bg-gray-800 p-4 rounded-lg hover:bg-gray-700 transition text-center">
          <h2 class="text-green-400 font-semibold mb-2">Contact Messages</h2>
          <p>View messages submitted via contact form.</p>
        </a>
      </div>
    </div>
  `,
})
export class Dashboard {}
