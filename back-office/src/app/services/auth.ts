import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  seConnecter(email: string, motDePasse: string): Observable<any> {

    return this.http.post<any>(
      `${this.apiUrl}/connexion`,
      {
        email: email,
        motDePasse: motDePasse
      }
    );
  }
}