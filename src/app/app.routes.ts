import { Routes } from '@angular/router';
import { Home } from './home/home';
import { ConferenceList } from './conference-list/conference-list';
import { ConferenceDetails } from './conference-details/conference-details';
import { Registration } from './registration/registration';
import { AdminLayout } from './admin-layout/admin-layout';
import { AdminDashboard } from './admin-dashboard/admin-dashboard';
import { ConferenceForm } from './conference-form/conference-form';

export const routes: Routes = [
  { path: '', component: Home, title: 'Accueil' },
  { path: 'conferences', component: ConferenceList, title: 'Conférences' },
  { path: 'conferences/:id', component: ConferenceDetails, title: 'Détail de la conférence' },
  { path: 'inscription/:id', component: Registration, title: 'Inscription' },
  {
    path: 'admin',
    component: AdminLayout,
    children: [
      { path: '', component: AdminDashboard, title: 'Admin - Conférences' },
      { path: 'add', component: ConferenceForm, title: 'Admin - Ajout' },
    ],
  },
  { path: '**', redirectTo: '' },
];