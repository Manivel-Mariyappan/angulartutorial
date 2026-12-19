import { Routes } from '@angular/router';
import { CompLearning } from './Components/comp-learning/comp-learning';
import { TemplateLearning } from './Components/template-learning/template-learning';
import { DirectiveLearning } from './Components/directive-learning/directive-learning';
import { DiLearning } from './Components/di-learning/di-learning';
import { RoutingLearning } from './Components/routing-learning/routing-learning';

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
        path: '',
        title: 'Angular Learning Notes',
        loadComponent: () => import('./Components/home/home').then((m) => m.Home)
    }
];
