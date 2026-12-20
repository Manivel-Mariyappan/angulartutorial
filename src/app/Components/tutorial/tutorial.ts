import { Component, HostListener, Signal, ViewEncapsulation, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink, RouterLinkActive } from '@angular/router';
import { Marked } from 'marked';
import { ThemeToggle } from '../../theme-toggle/theme-toggle';
import { gfmHeadingId } from 'marked-gfm-heading-id';
import hljs from 'highlight.js/lib/core';
import typescript from 'highlight.js/lib/languages/typescript';
import xml from 'highlight.js/lib/languages/xml';
import scss from 'highlight.js/lib/languages/scss';
import javascript from 'highlight.js/lib/languages/javascript';
import css from 'highlight.js/lib/languages/css';

hljs.registerLanguage('typescript', typescript);
hljs.registerLanguage('javascript', javascript); // also covers 'js'
hljs.registerLanguage('xml', xml); // also covers 'html'
hljs.registerLanguage('scss', scss);
hljs.registerLanguage('css', css);

interface Chapter {
  slug: string;
  title: string;
  description: string;
  file: string;
}

interface Topic {
  id: string;
  title: string;
}

@Component({
  selector: 'app-tutorial',
  imports: [RouterLink, RouterLinkActive, ThemeToggle],
  templateUrl: './tutorial.html',
  styleUrl: './tutorial.scss',
  encapsulation: ViewEncapsulation.None,
})
export class Tutorial {
  private http: HttpClient = inject(HttpClient);
  private route: ActivatedRoute = inject(ActivatedRoute);
  private sanitizer: DomSanitizer = inject(DomSanitizer);

  private sections: Record<string, { title: string; chapters: Chapter[] }> = {
    tutorial: {
      title: 'Learning Notes',
      chapters: [
        {
          slug: 'components',
          title: 'Components',
          description: 'The building blocks of an Angular app: selectors, styles, inputs, outputs and lifecycle.',
          file: 'notes/1-components/comp_learing.md',
        },
        {
          slug: 'templates',
          title: 'Templates',
          description: 'Show data, handle user events and control what appears on the page.',
          file: 'notes/2-templates/template_learning.md',
        },
        {
          slug: 'directives',
          title: 'Directives',
          description: 'Add extra behavior to HTML elements, with built-in and custom directives.',
          file: 'notes/3-directives/directive_learning.md',
        },
        {
          slug: 'di',
          title: 'Dependency Injection',
          description: 'Share code and data between components with services.',
          file: 'notes/4-dependency-injection/di_learning.md',
        },
        {
          slug: 'routing',
          title: 'Routing',
          description: 'Move between pages in your app without reloading, using routes and links.',
          file: 'notes/5-routing/routing_learning.md',
        },
        {
          slug: 'http',
          title: 'HTTP Client',
          description: 'Talk to a server: load and add data with HttpClient, handle errors, show a loader, and add interceptors.',
          file: 'notes/6-http-client/http_learning.md',
        },
        {
          slug: 'rendering',
          title: 'Server-side & Hybrid Rendering',
          description: 'Where the HTML is built: in the browser (CSR), on the server (SSR), at build time (SSG), and how hydration brings it to life.',
          file: 'notes/7-rendering/rendering_learning.md',
        },
        {
          slug: 'forms',
          title: 'Forms',
          description: 'Collect and check user input: template-driven and reactive forms, validators, error messages, custom validators and FormArray.',
          file: 'notes/8-forms/forms_learning.md',
        },
      ],
    },
    interview: {
      title: 'Interview Questions',
      chapters: [
        {
          slug: 'theory',
          title: 'Theory Questions',
          description: '30 common Angular interview questions, with short answers and memory tricks.',
          file: 'notes/interview/angular_interview_questions.md',
        },
        {
          slug: 'coding',
          title: 'Coding Questions',
          description: 'Code you may be asked to write: communication, forms, pipes, directives, interceptors and guards.',
          file: 'notes/interview/angular_coding_questions.md',
        },
        {
          slug: 'visual',
          title: 'Visual Notes',
          description: 'All 30 questions as 10 hand-drawn note pages. View them here or download them all.',
          file: 'notes/interview/angular_visual_notes.md',
        },
      ],
    },
    javascript: {
      title: 'JavaScript',
      chapters: [
        {
          slug: 'theory',
          title: 'Theory Questions',
          description: '24 core JavaScript topics with simple definitions and examples: data types, hoisting, closures, promises, event loop and more.',
          file: 'notes/javascript/js_interview_questions.md',
        },
        {
          slug: 'coding',
          title: 'Coding Questions',
          description: '7 common JavaScript programs you may be asked to write in an interview.',
          file: 'notes/javascript/js_coding_questions.md',
        },
        {
          slug: 'visual',
          title: 'Visual Notes',
          description: 'JavaScript as 19 hand-drawn note pages. View them here or download them all.',
          file: 'notes/javascript/js_visual_notes.md',
        },
      ],
    },
    rxjs: {
      title: 'RxJS Notes',
      chapters: [
        {
          slug: 'theory',
          title: 'Theory Questions',
          description: 'RxJS basics and the most used operators, each with a simple definition, a diagram and a memory trick.',
          file: 'notes/rxjs/rxjs_interview_questions.md',
        },
        {
          slug: 'visual',
          title: 'Visual Notes',
          description: 'RxJS basics and the most used operators as 8 hand-drawn pages. View them here or download them all.',
          file: 'notes/rxjs/rxjs_visual_notes.md',
        },
      ],
    },
    html: {
      title: 'HTML Interview Questions',
      chapters: [
        {
          slug: 'theory',
          title: 'Theory Questions',
          description: '8 common HTML interview questions: HTML5 vs HTML4, semantic elements, inline vs block, meta tags, attributes and the DOM.',
          file: 'notes/html/html_interview_questions.md',
        },
      ],
    },
    css: {
      title: 'CSS Interview Questions',
      chapters: [
        {
          slug: 'theory',
          title: 'Theory Questions',
          description: '17 common CSS interview questions: styling methods, box model, selectors, positioning, Flexbox, media queries, units, SCSS and the viewport.',
          file: 'notes/css/css_interview_questions.md',
        },
      ],
    },
    bootstrap: {
      title: 'Bootstrap 5.3',
      chapters: [
        {
          slug: 'path',
          title: 'Learning Path',
          description: 'The Bootstrap 5.3 learning path as a PDF. View it here or download it.',
          file: 'notes/bootstrap/bootstrap_learning_path.md',
        },
      ],
    },
    web: {
      title: 'Web Basics',
      chapters: [
        {
          slug: 'visual',
          title: 'Visual Notes',
          description: 'Monolithic vs Microservices, JSON, Web Storage and API Errors as 4 hand-drawn pages. View them here or download them all.',
          file: 'notes/web/web_visual_notes.md',
        },
      ],
    },
  };

  // Which section this page shows comes from the route's data: { section: 'tutorial' | 'interview' }.
  section: string = this.route.snapshot.data['section'] ?? 'tutorial';
  sectionTitle: string = this.sections[this.section].title;
  chapters: Chapter[] = this.sections[this.section].chapters;

  current = signal<Chapter | null>(null);
  // Position of the open chapter, for "Chapter 2 of 7" and the Previous / Next buttons.
  index: Signal<number> = computed(() => this.chapters.findIndex((c) => c.slug === this.current()?.slug));
  prev: Signal<Chapter | null> = computed(() => this.chapters[this.index() - 1] ?? null);
  next: Signal<Chapter | null> = computed(() => (this.index() >= 0 ? this.chapters[this.index() + 1] ?? null : null));
  topics = signal<Topic[]>([]);
  activeTopic = signal<string>('');
  html = signal<SafeHtml>('');
  error = signal<string>('');

  private marked: Marked = new Marked(gfmHeadingId(), {
    renderer: {
      code({ text, lang }): string {
        const language: string = lang && hljs.getLanguage(lang) ? lang : 'plaintext';
        const code: string =
          language === 'plaintext'
            ? text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
            : hljs.highlight(text, { language }).value;
        return `<pre class="code-block"><code class="hljs language-${language}">${code}</code></pre>`;
      },
    },
  });

  constructor() {
    this.route.paramMap.subscribe((params) => {
      const chapter: Chapter | undefined = this.chapters.find((c) => c.slug === params.get('chapter'));
      this.current.set(chapter ?? null);
      if (!chapter) {
        this.html.set('');
        this.topics.set([]);
        this.error.set('Chapter not found.');
        return;
      }
      this.load(chapter);
    });
  }

  private load(chapter: Chapter): void {
    this.error.set('');
    this.html.set('');
    this.topics.set([]);
    this.http.get(chapter.file, { responseType: 'text' }).subscribe({
      next: (md: string) => {
        const doc: Document = new DOMParser().parseFromString(this.marked.parse(md, { async: false }), 'text/html');

        // Each md file is wrapped in a <table>: Topics | content. Keep only the content;
        // the "On this page" list shows the topics instead.
        const cells: NodeListOf<HTMLTableCellElement> = doc.querySelectorAll('body > table:first-child > tbody > tr > td');
        const content: HTMLElement = cells.length === 2 ? cells[1] : doc.body;

        const topics: Topic[] = Array.from(content.querySelectorAll('h2')).map((h) => ({
          id: h.id,
          title: h.textContent ?? '',
        }));
        this.topics.set(topics);
        this.activeTopic.set(topics[0]?.id ?? '');
        // Trusted: it comes only from our own md files. Without this, Angular strips the
        // heading ids, and the "On this page" links have nothing to scroll to.
        this.html.set(this.sanitizer.bypassSecurityTrustHtml(content.innerHTML));
        window.scrollTo(0, 0);
      },
      error: () =>
        this.error.set('Could not load ' + chapter.file + '. If you just added this file, restart ng serve.'),
    });
  }

  // Highlight the topic you are reading in "On this page".
  @HostListener('window:scroll')
  onScroll(): void {
    let active: string = this.topics()[0]?.id ?? '';
    for (const topic of this.topics()) {
      const el: HTMLElement | null = document.getElementById(topic.id);
      if (el && el.getBoundingClientRect().top <= 120) {
        active = topic.id;
      }
    }
    this.activeTopic.set(active);
  }

  scrollTo(id: string, event?: Event): void {
    event?.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  backToTop(event: Event): void {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Links like "#selector" inside the content would leave the page because of <base href="/">.
  onContentClick(event: MouseEvent): void {
    const href: string | null = (event.target as HTMLElement).closest('a')?.getAttribute('href') ?? null;
    if (href && href.startsWith('#')) {
      this.scrollTo(decodeURIComponent(href.slice(1)), event);
    }
  }
}
