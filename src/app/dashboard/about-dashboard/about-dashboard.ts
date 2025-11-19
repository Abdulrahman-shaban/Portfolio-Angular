import { Component, OnInit } from '@angular/core';
import { AboutService } from '../../services/about.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
selector: 'app-about-dashboard',
templateUrl: './about-dashboard.html',
styleUrls: ['./about-dashboard.css'],
imports: [FormsModule,CommonModule],

})
export class AboutDashboardComponent implements OnInit {
about: any = { description: '', skills: [] };
newSkill = '';


constructor(private aboutSrv: AboutService) {}


ngOnInit(): void {
this.aboutSrv.getAbout().subscribe((res: any) => {
if (res) this.about = res;
});
}


addSkill() {
if (this.newSkill.trim() !== '') {
this.about.skills.push(this.newSkill);
this.newSkill = '';
}
}


removeSkill(i: number) {
this.about.skills.splice(i, 1);
}


save() {
this.aboutSrv.updateAbout(this.about).subscribe(() => {
alert('About section updated successfully!');
});
}
}
