import { Component,OnInit, signal } from '@angular/core';
import { Signalement } from '../../services/signalement';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  imports: [FormsModule],
  selector: 'app-signalements',
  styleUrl: './signalements.css',
  templateUrl: './signalements.html',
})
export class Signalements implements OnInit{
  //Creer une variable signalement de type tableau vide
  signalements = signal<any[]>([]);
  detailsSignal= signal<any>(null);

  categories = signal<any>(null);
  statuts = signal<any>(null);

  pageActuelle = 1;
  totalPages = 1;
  
  statutSelectionne = '';
  categorieSelectionnee = '';

  constructor(private signalementService: Signalement, private router: Router){}

  ngOnInit(): void {
    this.rechercher();
    this.getFiltres();
  }

  getSignalement(): void{
    this.signalementService.getSignalements().subscribe({
      next: (reponse) => {
        console.log('Réponse complète :', reponse);

        //Mettre la reponse de l'API dans ma variable signalement
        this.signalements.set(reponse.donnees);

      }
    });
  }

  getDetailSignalement(idSignal: string): void{
    this.signalementService.getDetailBySignalement(idSignal).subscribe({
      next: (reponse) => {
        this.detailsSignal.set(reponse);
      }
    });
  }

  rechercher(): void {

      // Appeler l'API avec les filtres actuels et la page actuelle
      this.signalementService
          .rechercher(this.statutSelectionne, this.categorieSelectionnee, this.pageActuelle)
          .subscribe({

              // Traiter la réponse lorsque l'API répond correctement
              next: (reponse) => {
                  console.log('Réponse complète :', reponse);

                  // Mettre les signalements reçus dans la variable utilisée par le tableau
                  this.signalements.set(reponse.donnees);

                  // Récupérer le nombre total de pages retourné par l'API
                  this.totalPages = reponse.pagination.pages;
              },

              // Afficher l'erreur si l'appel à l'API échoue
              error: (erreur) => {
                  console.error('Erreur API :', erreur);
              }
          });
  }

  getFiltres(): void {
    // Récupérer les signalements depuis l'API
    this.signalementService.getSignalements().subscribe({
        next: (reponse) => {
            // Récupérer les catégories présentes
            this.categories.set(
              // Supprime les doublons
                [...new Set(
                  //Parcours chaque signalement présent dans reponse.donnees
                    reponse.donnees.map(
                        (signalement: any) => signalement.categorie
                    )
                )]
            );

            // Récupérer les statuts sans doublons
            this.statuts.set(
                [...new Set(
                    reponse.donnees.map(
                        (signalement: any) => signalement.statut
                    )
                )]
            );

            
        }
    });
  }

  pageSuivante(): void {
    if (this.pageActuelle < this.totalPages) {
      this.pageActuelle++;
      this.rechercher();
    }
  }

  pagePrecedente(): void {
    if (this.pageActuelle > 1) {
      this.pageActuelle--;
      this.rechercher();
    }
  }

  voirDetail(idSignal: string): void {
    this.router.navigate(['/detail-signalement', idSignal]);
  }

  Quitter(): void {
    this.router.navigate(['/connexion']);
  }
}
