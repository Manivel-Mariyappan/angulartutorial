import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface LinkItem {
  title: string;
  link: string[];
}

interface HomeCard {
  icon: string;
  title: string;
  description: string;
  button: string;
  link: string[];
  items: LinkItem[];
  download?: string;
}

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  cards: HomeCard[] = [
    {
      icon: '📘',
      title: 'Tutorial',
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
      ],
    },
    {
      icon: '🎯',
      title: 'Angular Interview Questions',
      description: '30 common questions with short answers and memory tricks, plus code you may be asked to write.',
      button: 'Start practicing',
      link: ['/interview', 'theory'],
      items: [
        { title: 'Theory Questions (30)', link: ['/interview', 'theory'] },
        { title: 'Coding Questions (9)', link: ['/interview', 'coding'] },
      ],
    },
    {
      icon: '🖼️',
      title: 'Visual Notes',
      description: 'All 30 interview questions as 10 hand-drawn note pages. View them or download them all.',
      button: 'View notes',
      link: ['/interview', 'visual'],
      items: [
        { title: 'View all 10 pages', link: ['/interview', 'visual'] },
      ],
      download: 'interview-notes/angular-interview-notes.zip',
    },
    {
      icon: '🟨',
      title: 'JavaScript',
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
      icon: '🌊',
      title: 'RxJS',
      description: 'RxJS basics and the most used operators, with simple diagrams, memory tricks and 8 hand-drawn pages.',
      button: 'Start RxJS',
      link: ['/rxjs', 'theory'],
      items: [
        { title: 'Theory Questions', link: ['/rxjs', 'theory'] },
        { title: 'Visual Notes (8 pages)', link: ['/rxjs', 'visual'] },
      ],
      download: 'rxjs-notes/rxjs-notes.zip',
    },
  ];
}
