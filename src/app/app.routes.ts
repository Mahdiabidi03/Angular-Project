import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Profile } from './profile/profile';
import { ConferenceList } from './conference-list/conference-list';
import { Registration } from './registration/registration';
import { Friends } from './friends/friends';
import { Notifications } from './notifications/notifications';
import { AdminLayout } from './admin-layout/admin-layout';
import { AdminDashboard } from './admin-dashboard/admin-dashboard';
import { AddConference } from './add-conference/add-conference';

export const routes: Routes = [
  { path: '', component: Home, title: 'Accueil' },
  { path: 'profil', component: Profile, title: 'Profil' },
  { path: 'conferences', component: ConferenceList, title: 'Conférences' },
  { path: 'inscription/:id', component: Registration, title: 'Inscription' },
  { path: 'amis', component: Friends, title: 'Amis' },
  { path: 'notifications', component: Notifications, title: 'Notifications' },
  {
    path: 'admin',
    component: AdminLayout,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: AdminDashboard, title: 'Admin - Dashboard' },
      { path: 'ajouter', component: AddConference, title: 'Admin - Ajouter conférence' },
    ],
  },
  { path: '**', redirectTo: '' },
];