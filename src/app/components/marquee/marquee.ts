// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-marquee',
//   imports: [],
//   templateUrl: './marquee.html',
//   styleUrl: './marquee.css',
// })
// export class Marquee {

// }
import { Component } from '@angular/core';

@Component({
  selector: 'app-tech-marquee',
  standalone: true,
  templateUrl: './marquee.html',
})
export class Marquee {
  icons = [
    { src: 'assets/html.webp', alt: 'HTML' },
    { src: 'assets/css.webp', alt: 'CSS' },
    { src: 'assets/js.webp', alt: 'JS' },
    { src: 'assets/react.webp', alt: 'React' },
    { src: 'assets/vue.webp', alt: 'Vue' },
    { src: 'assets/next.webp', alt: 'Next' },
    { src: 'assets/git.jpg', alt: 'Git' },
    { src: 'assets/figma.webp', alt: 'Figma' },
  ];
}
