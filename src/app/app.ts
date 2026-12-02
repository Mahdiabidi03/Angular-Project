import { Component } from '@angular/core';

import { Header } from './header/header';
import { Menu } from './menu/menu';
import { Profile } from './profile/profile';
import { Friends } from './friends/friends';
import { Notifications } from './notifications/notifications';
import { Footer } from './footer/footer';
import { Home } from './home/home';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';


@Component({
  selector: 'app-root',
  imports: [
    Header,
    Menu,
    Profile,
    Friends,
    Notifications,
    Footer,
    Home,
    RouterOutlet,
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}