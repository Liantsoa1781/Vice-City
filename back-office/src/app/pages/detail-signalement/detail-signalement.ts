import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Signalement } from '../../services/signalement';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
    imports: [FormsModule],
    selector: 'app-detail-signalement',
    templateUrl: './detail-signalement.html',
    styleUrl: './detail-signalement.css'
})
export class DetailSignalement implements OnInit {

    detailsSignal = signal<any>(null);
    motifRejet = '';

    constructor(
        private route: ActivatedRoute,
        private signalementService: Signalement,
        private router: Router
    ) {}

    ngOnInit(): void {
      this.afficherDetails();
    }

    

    afficherDetails(): void{
      // Récupérer l'id présent dans l'URL
      const idSignal = this.route.snapshot.paramMap.get('id');

        // Vérifier qu'un id a bien été récupéré
        if (idSignal) {

            // Appeler l'API pour récupérer le détail du signalement
            this.signalementService
                .getDetailBySignalement(idSignal)
                .subscribe({
                    next: (reponse) => {

                        // Afficher la réponse dans la console
                        console.log('Détail reçu :', reponse);

                        // Mettre le détail dans le signal
                        this.detailsSignal.set(reponse);
                    },
                    error: (erreur) => {
                        console.error('Erreur API :', erreur);
                    }
                });
        }
      }

    retourListe(): void {
      this.router.navigate(['/signalements']);
    }

    // Permet de passer le signalement de NOUVEAU à PRIS_EN_CHARGE
    prendreEnCharge(): void {

        // On récupère l'identifiant présent dans l'URL
        const idSignal = this.route.snapshot.paramMap.get('id');

        if (idSignal) {

            // Appel de l'API pour changer le statut
            this.signalementService
                .changerStatut(idSignal, 'PRIS_EN_CHARGE')
                .subscribe({

                    // L'API a répondu correctement
                    next: (reponse) => {

                        console.log('Signalement pris en charge :', reponse);

                        // On met à jour les données affichées
                        this.detailsSignal.set(reponse);
                    },

                    // Une erreur est survenue pendant l'appel API
                    error: (erreur) => {
                        console.error('Erreur :', erreur);
                    }
                });
        }
    }

    // Permet de passer le signalement de PRIS_EN_CHARGE à EN_COURS
    passerEnCours(): void {

        // On récupère l'identifiant présent dans l'URL
        const idSignal = this.route.snapshot.paramMap.get('id');

        if (idSignal) {

            // Appel de l'API pour changer le statut
            this.signalementService
                .changerStatut(idSignal, 'EN_COURS')
                .subscribe({

                    // L'API a répondu correctement
                    next: (reponse) => {

                        console.log('Signalement passé en cours :', reponse);

                        // On met à jour les données affichées
                        this.detailsSignal.set(reponse);
                    },

                    // Une erreur est survenue
                    error: (erreur) => {
                        console.error('Erreur :', erreur);
                    }
                });
        }
    }

    // Permet de passer le signalement de EN_COURS à RESOLU
    resoudre(): void {

        // On récupère l'identifiant présent dans l'URL
        const idSignal = this.route.snapshot.paramMap.get('id');

        if (idSignal) {

            // Appel de l'API pour changer le statut
            this.signalementService
                .changerStatut(idSignal, 'RESOLU')
                .subscribe({

                    // L'API a répondu correctement
                    next: (reponse) => {

                        console.log('Signalement résolu :', reponse);

                        // Mise à jour de l'affichage
                        this.detailsSignal.set(reponse);
                    },

                    // Gestion d'une éventuelle erreur API
                    error: (erreur) => {
                        console.error('Erreur :', erreur);
                    }
                });
        }
    }

    // Permet de rejeter le signalement avec un motif
    rejeter(): void {

        // On vérifie que le motif contient quelque chose
        if (!this.motifRejet.trim()) {
            return;
        }

        // On récupère l'identifiant du signalement dans l'URL
        const idSignal = this.route.snapshot.paramMap.get('id');

        if (idSignal) {

            // Envoie le statut REJETE et le motif à l'API
            this.signalementService
                .rejeterSignalement(idSignal, this.motifRejet)
                .subscribe({

                    // L'API a accepté le changement
                    next: (reponse) => {

                        console.log('Signalement rejeté :', reponse);

                        // Mise à jour du signalement affiché
                        this.detailsSignal.set(reponse);

                        // Vide le champ après le rejet
                        this.motifRejet = '';
                    },

                    // Gestion d'une erreur API
                    error: (erreur) => {
                        console.error('Erreur :', erreur);
                    }
                });
        }
    }
}