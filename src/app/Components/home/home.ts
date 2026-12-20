import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ThemeToggle } from '../../theme-toggle/theme-toggle';

interface LinkItem {
  title: string;
  link: string[];
}

interface HomeCard {
  icon: string;
  title: string;
  short: string; // label in the top bar
  tag: string; // small badge, e.g. "7 chapters"
  color: string; // card accent colour
  description: string;
  button: string;
  link: string[];
  items: LinkItem[];
  download?: string;
}

interface Stat {
  value: string;
  label: string;
}

@Component({
  selector: 'app-home',
  imports: [RouterLink, ThemeToggle],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  // Phone menu: open or closed (the links are hidden until the button is tapped)
  menuOpen = signal<boolean>(false);

  toggleMenu(): void {
    this.menuOpen.update((open: boolean) => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  stats: Stat[] = [
    { value: '8', label: 'Angular chapters' },
    { value: '70+', label: 'Interview questions' },
    { value: '41', label: 'Hand-drawn pages' },
  ];

  cards: HomeCard[] = [
    {
      icon: 'logos/html.svg',
      title: 'HTML Interview Questions',
      short: 'HTML',
      tag: '8 questions',
      color: '#ea580c',
      description: 'Common HTML interview questions: HTML5 vs HTML4, semantic elements, meta tags, attributes and the DOM.',
      button: 'Start HTML',
      link: ['/html', 'theory'],
      items: [{ title: 'Theory Questions (8)', link: ['/html', 'theory'] }],
    },
    {
      icon: 'logos/css.svg',
      title: 'CSS Interview Questions',
      short: 'CSS',
      tag: '17 questions',
      color: '#2563eb',
      description: 'Common CSS interview questions: box model, selectors, positioning, Flexbox, media queries, units, SCSS and the viewport.',
      button: 'Start CSS',
      link: ['/css', 'theory'],
      items: [{ title: 'Theory Questions (17)', link: ['/css', 'theory'] }],
    },
    {
      icon: 'logos/angular.svg',
      title: 'Angular Interview Questions',
      short: 'Interview',
      tag: '39 questions · 10 pages',
      color: '#e11d48',
      description: '30 common questions with short answers and memory tricks, plus code you may be asked to write. Also available as 10 hand-drawn note pages.',
      button: 'Start practicing',
      link: ['/interview', 'theory'],
      items: [
        { title: 'Theory Questions (30)', link: ['/interview', 'theory'] },
        { title: 'Coding Questions (9)', link: ['/interview', 'coding'] },
        { title: 'Visual Notes (10 pages)', link: ['/interview', 'visual'] },
      ],
      download: 'interview-notes/angular-interview-notes.zip',
    },
    {
      icon: 'logos/javascript.svg',
      title: 'JavaScript',
      short: 'JavaScript',
      tag: '31 Q · 19 pages',
      color: '#d97706',
      description: 'Core JavaScript interview topics, common coding programs, and 19 hand-drawn note pages.',
      button: 'Start JavaScript',
      link: ['/javascript', 'theory'],
      items: [
        { title: 'Theory Questions (24)', link: ['/javascript', 'theory'] },
        { title: 'Coding Questions (7)', link: ['/javascript', 'coding'] },
        { title: 'Visual Notes (19 pages)', link: ['/javascript', 'visual'] },
      ],
      download: 'js-notes/javascript-notes.zip',
    },
    {
      icon: 'logos/rxjs.svg',
      title: 'RxJS',
      short: 'RxJS',
      tag: '8 pages',
      color: '#db2777',
      description: 'RxJS basics and the most used operators, with simple diagrams, memory tricks and 8 hand-drawn pages.',
      button: 'Start RxJS',
      link: ['/rxjs', 'theory'],
      items: [
        { title: 'Theory Questions', link: ['/rxjs', 'theory'] },
        { title: 'Visual Notes (8 pages)', link: ['/rxjs', 'visual'] },
      ],
      download: 'rxjs-notes/rxjs-notes.zip',
    },
    {
      icon: 'logos/tutorial.svg',
      title: 'Tutorial',
      short: 'Tutorial',
      tag: '8 chapters',
      color: '#6366f1',
      description: 'Learn Angular step by step, with simple definitions and examples.',
      button: 'Start learning',
      link: ['/tutorial', 'components'],
      items: [
        { title: 'Components', link: ['/tutorial', 'components'] },
        { title: 'Templates', link: ['/tutorial', 'templates'] },
        { title: 'Directives', link: ['/tutorial', 'directives'] },
        { title: 'Dependency Injection', link: ['/tutorial', 'di'] },
        { title: 'Routing', link: ['/tutorial', 'routing'] },
        { title: 'HTTP Client', link: ['/tutorial', 'http'] },
        { title: 'Server-side & Hybrid Rendering', link: ['/tutorial', 'rendering'] },
        { title: 'Forms', link: ['/tutorial', 'forms'] },
      ],
    },
    {
      icon: 'logos/bootstrap.svg',
      title: 'Bootstrap 5.3',
      short: 'Bootstrap',
      tag: '1 learning path',
      color: '#7952b3',
      description: 'The Bootstrap 5.3 learning path as a PDF. View it here or download it.',
      button: 'Start Bootstrap',
      link: ['/bootstrap', 'path'],
      items: [
        { title: 'Learning Path', link: ['/bootstrap', 'path'] },
      ],
    },
    {
      icon: 'logos/web.svg',
      title: 'Web Basics',
      short: 'Web Basics',
      tag: '4 pages',
      color: '#059669',
      description: 'Monolithic vs Microservices, JSON, Web Storage and API Errors as 4 hand-drawn pages.',
      button: 'Open Web Basics',
      link: ['/web', 'visual'],
      items: [
        { title: 'Monolithic vs Microservices', link: ['/web', 'visual'] },
        { title: 'JSON', link: ['/web', 'visual'] },
        { title: 'Web Storage', link: ['/web', 'visual'] },
        { title: 'API Errors', link: ['/web', 'visual'] },
      ],
      download: 'web-notes/web-basics-notes.zip',
    },
  ];
}
