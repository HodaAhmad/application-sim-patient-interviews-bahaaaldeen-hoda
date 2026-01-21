import { Routes } from '@angular/router';
import { Layout } from './shared/layout/layout';
import { Welcome } from './features/welcome/welcome';
import { Chat } from './features/chat/chat';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      { path: '', pathMatch: 'full', component: Welcome },
      { path: 'chat/:lang/:mood', component: Chat },
    ],
  },
  { path: '**', redirectTo: '' },
];
