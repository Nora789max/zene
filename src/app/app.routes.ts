import { Routes } from '@angular/router';
import { HomeComponent } from './home-component/home-component';
import { AlbumsComponent } from './albums-component/albums-component';
import { AboutComponent } from './about-component/about-component';



export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'home', component: HomeComponent },
    { path: 'albums', component: AlbumsComponent },
    { path: 'about', component: AboutComponent },
];
