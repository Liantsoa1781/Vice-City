import { Routes } from '@angular/router';
import { Connexion } from './pages/connexion/connexion';
import { Signalements } from './pages/signalements/signalements';
import { DetailSignalement } from './pages/detail-signalement/detail-signalement';

export const routes: Routes = [
  {
    path: 'connexion',
    component: Connexion
  },
  {
    path: 'signalements',
    component: Signalements
  },
  {
    path: 'detail-signalement/:id',
    component: DetailSignalement
  },
  {
    path: '',
    redirectTo: 'connexion',
    pathMatch: 'full'
  }
];