import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-connexion',
  imports: [FormsModule],
  templateUrl: './connexion.html',
  styleUrl: './connexion.css'
})
export class Connexion {

  email = '';
  motDePasse = '';
  erreur = '';

  constructor(private authService: AuthService, private router: Router) {}

  seConnecter(): void {
    this.erreur = '';

    this.authService.seConnecter(this.email, this.motDePasse).subscribe({
      next: (reponse) => {
        console.log('Connexion réussie :', reponse);

        //Enregistre dans localstorage le jeton et l'utilisateur connecté
        localStorage.setItem('jeton', reponse.jeton);
        localStorage.setItem(
          'utilisateur',
          JSON.stringify(reponse.utilisateur)
        );

        //Quand c'est ok, vas dans la page des signalements
        this.router.navigate(['/signalements']);
      },

      error: () => {
        this.erreur = 'E-mail ou mot de passe incorrect.';
      }
    });
  }
}