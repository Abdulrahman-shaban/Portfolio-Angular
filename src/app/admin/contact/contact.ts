import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  template: `
    <div class="min-h-screen bg-gray-900 text-gray-300 p-6">
      <h1 class="text-3xl font-bold text-green-400 mb-6">Contact Messages</h1>
      <div class="grid gap-4">
        <div *ngFor="let msg of messages" class="bg-gray-800 p-4 rounded-lg">
          <h2 class="text-green-400 font-semibold">{{msg.name}} ({{msg.email}})</h2>
          <h3 class="text-yellow-400 font-semibold">{{msg.subject}}</h3>
          <p>{{msg.message}}</p>
        </div>
      </div>
    </div>
  `,
})
export class Contact {
  messages = [
    { name: 'John Doe', email: 'john@example.com', subject: 'Collaboration', message: 'Hi AbdulRahman, I want to collaborate.' },
    { name: 'Jane Smith', email: 'jane@example.com', subject: 'Job Inquiry', message: 'Are you available for freelance work?' },
  ];
}
