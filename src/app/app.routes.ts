import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        pathMatch: 'full',
        loadComponent: () => {return import('./features/home/homepage/homepage').then(m => m.Homepage)}
    },
    {
        path: 'homepage',
        loadComponent: () => {return import('./features/home/homepage/homepage').then(m => m.Homepage)}
    },

];
