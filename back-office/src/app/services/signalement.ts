import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class Signalement {
    private apiUrl = 'http://localhost:3000/api';

    constructor(private http: HttpClient) {}

    getSignalements(): Observable<any> {
        return this.http.get<any>(
        `${this.apiUrl}/signalements`
        );
    }

    getDetailBySignalement(idSignal : string): Observable<any> {
        return this.http.get<any>(
            `${this.apiUrl}/signalements/${idSignal}`
        );
    }

    rechercher(statut: string, categorie: string, page: number): Observable<any> {
        let url = `${this.apiUrl}/signalements?page=${page}`;

        if (statut && categorie) {
            url += `&statut=${statut}&categorie=${categorie}`;
        }
        else if (statut) {
            url += `&statut=${statut}`;
        }
        else if (categorie) {
            url += `&categorie=${categorie}`;
        }

        return this.http.get<any>(url);
    }

    changerStatut(idSignal: string, statut: string): Observable<any> {

        // On récupère le JWT enregistré lors de la connexion
        const jeton = localStorage.getItem('jeton');

        // On prépare le header Authorization
        const headers = new HttpHeaders({
            Authorization: `Bearer ${jeton}`
        });

        return this.http.patch<any>(
            `${this.apiUrl}/signalements/${idSignal}/statut`,
            {
                statut: statut
            },
            {
                headers: headers
            }
        );
    }

    rejeterSignalement(idSignal: string, motif: string): Observable<any> {

        // On récupère le JWT
        const jeton = localStorage.getItem('jeton');

        // On prépare le header Authorization
        const headers = new HttpHeaders({
            Authorization: `Bearer ${jeton}`
        });

        return this.http.patch<any>(
            `${this.apiUrl}/signalements/${idSignal}/statut`,
            {
                statut: 'REJETE',
                motif: motif
            },
            {
                headers: headers
            }
        );
    }
}
