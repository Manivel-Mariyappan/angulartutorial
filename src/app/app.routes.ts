import { Routes } from '@angular/router';
import { CompLearning } from './Components/comp-learning/comp-learning';
import { TemplateLearning } from './Components/template-learning/template-learning';
import { DirectiveLearning } from './Components/directive-learning/directive-learning';
import { DiLearning } from './Components/di-learning/di-learning';
import { RoutingLearning } from './Components/routing-learning/routing-learning';
import { HttpLearning } from './Components/http-learning/http-learning';
import { RenderingLearning } from './Components/rendering-learning/rendering-learning';

export const routes: Routes = [
    {
        path: 'comp-learning',
        component: CompLearning
    },
    {
        path: 'template-learning',
        component: TemplateLearning
    },
    {
        path: 'directive-learning',
        component: DirectiveLearning
    },
    {
        path: 'di-learning',
        component: DiLearning
    },
    {
        path: 'routing-learning',
        component: RoutingLearning
    },
    {
        path: 'http-learning',
        component: HttpLearning
    },
    {
        path: 'rendering-learning',
        component: RenderingLearning
    },
    // {
    //     path: 'tutorial',
    //     redirectTo: 'tutorial/components',
    //     pathMatch: 'full'
    // },
    {
        path: 'tutorial/:chapter',
        loadComponent: () => import('./Components/tutorial/tutorial').then((m) => m.Tutorial),
        data: { section: 'tutorial' }
    },
    {
        path: 'interview',
        redirectTo: 'interview/theory',
        pathMatch: 'full'
    },
    {
        path: 'interview/:chapter',
        loadComponent: () => import('./Components/tutorial/tutorial').then((m) => m.Tutorial),
        data: { section: 'interview' }
    },
    {
        path: 'rxjs',
        redirectTo: 'rxjs/theory',
        pathMatch: 'full'
    },
    {
        path: 'javascript',
        redirectTo: 'javascript/theory',
        pathMatch: 'full'
    },
    {
        path: 'javascript/:chapter',
        loadComponent: () => import('./Components/tutorial/tutorial').then((m) => m.Tutorial),
        data: { section: 'javascript' }
    },
    {
        path: 'rxjs/:chapter',
        loadComponent: () => import('./Components/tutorial/tutorial').then((m) => m.Tutorial),
        data: { section: 'rxjs' }
    },
    {
        path: 'html',
        redirectTo: 'html/theory',
        pathMatch: 'full'
    },
    {
        path: 'html/:chapter',
        loadComponent: () => import('./Components/tutorial/tutorial').then((m) => m.Tutorial),
        data: { section: 'html' }
    },
    {
        path: 'css',
        redirectTo: 'css/theory',
        pathMatch: 'full'
    },
    {
        path: 'css/:chapter',
        loadComponent: () => import('./Components/tutorial/tutorial').then((m) => m.Tutorial),
        data: { section: 'css' }
    },
    {
        path: 'bootstrap',
        redirectTo: 'bootstrap/path',
        pathMatch: 'full'
    },
    {
        path: 'bootstrap/:chapter',
        loadComponent: () => import('./Components/tutorial/tutorial').then((m) => m.Tutorial),
        data: { section: 'bootstrap' }
    },
    {
        path: 'web',
        redirectTo: 'web/visual',
        pathMatch: 'full'
    },
    {
        path: 'web/:chapter',
        loadComponent: () => import('./Components/tutorial/tutorial').then((m) => m.Tutorial),
        data: { section: 'web' }
    },
    {
        path: '',
        title: 'Angular Learning Notes',
        loadComponent: () => import('./Components/home/home').then((m) => m.Home)
    }
];
