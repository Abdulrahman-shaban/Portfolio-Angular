import { Component, signal } from '@angular/core';
import { Hero } from '../../components/hero/hero';
import { Marquee } from '../../components/marquee/marquee';
import { About } from '../../components/about/about';
import { Services } from '../../components/services/services';
import { Projects } from '../../components/projects/projects';
import { Contact } from '../../components/contact/contact';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    Hero,
    Marquee,
    About,
    Services,
    Projects,
    Contact
  ],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomePageComponent {}
