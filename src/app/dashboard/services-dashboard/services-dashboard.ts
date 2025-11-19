import { Component, OnInit } from '@angular/core';
import { ServiceService } from '../../services/service.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';



@Component({
selector: 'app-services-dashboard',
templateUrl: './services-dashboard.html',
imports: [FormsModule,CommonModule],

styleUrls: ['./services-dashboard.css']
})
export class ServicesDashboardComponent implements OnInit {
services: any[] = [];
newService = { title: '', icon: '', description: '' };
editMode = false;
editId = '';


constructor(private srv: ServiceService) {}


ngOnInit(): void {
this.load();
}


load() {
this.srv.getAll().subscribe((res: any) => this.services = res);
}


create() {
this.srv.create(this.newService).subscribe(() => {
this.newService = { title: '', icon: '', description: '' };
this.load();
});
}


startEdit(item: any) {
this.editMode = true;
this.editId = item._id;
this.newService = { ...item };
}


update() {
this.srv.update(this.editId, this.newService).subscribe(() => {
this.editMode = false;
this.newService = { title: '', icon: '', description: '' };
this.load();
});
}


delete(id: string) {
if (confirm('Are you sure?')) {
this.srv.delete(id).subscribe(() => this.load());
}
}
}
