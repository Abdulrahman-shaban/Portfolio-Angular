import { Component, OnInit } from '@angular/core';
import { ProjectService } from '../../services/project.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';



@Component({
selector: 'app-projects-dashboard',
templateUrl: './projects-dashboard.html',
imports: [FormsModule,CommonModule],
styleUrls: ['./projects-dashboard.css']
})
export class ProjectsDashboardComponent implements OnInit {
projects: any[] = [];
newProject = { title: '', image: '', github: '', demo: '', description: '' };
editMode = false;
editId = '';


constructor(private projectSrv: ProjectService) {}


ngOnInit(): void {
this.load();
}


load() {
this.projectSrv.getAll().subscribe((res: any) => this.projects = res);
}


create() {
this.projectSrv.create(this.newProject).subscribe(() => {
this.newProject = { title: '', image: '', github: '', demo: '', description: '' };
this.load();
});
}


startEdit(p: any) {
this.editMode = true;
this.editId = p._id;
this.newProject = { ...p };
}


update() {
this.projectSrv.update(this.editId, this.newProject).subscribe(() => {
this.editMode = false;
this.newProject = { title: '', image: '', github: '', demo: '', description: '' };
this.load();
});
}


delete(id: string) {
if (confirm('Are you sure?')) {
this.projectSrv.delete(id).subscribe(() => this.load());
}
}
}
