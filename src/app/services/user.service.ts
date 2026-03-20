import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UserRegisterRequest, UserRegisterResponse } from '../models/user.model';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  // Usa comillas invertidas (las que están al lado de la 'P' o 'Ñ')
  private readonly API_URL = `${environment.apiUrl}/api/v1/users`;

  constructor(private http: HttpClient) { }

  register(userData: UserRegisterRequest): Observable<UserRegisterResponse> {
    return this.http.post<UserRegisterResponse>(this.API_URL, userData);
  }

}
