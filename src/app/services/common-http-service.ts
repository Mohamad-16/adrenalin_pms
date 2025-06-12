import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {environment} from '../../environments/environment';
import { Observable } from 'rxjs'; 
declare var AesEnDe: any;
@Injectable({
  providedIn: 'root'
})
export class CommonHttpService { 

  constructor(private http: HttpClient) { }
  private apiUrl = 'https://maxsandbox1.myadrenalin.com';
  

  get(endpoint: any): Observable <any> {
    return this.http.get(`${this.apiUrl}/${endpoint}`);
  }

  // Generic POST method
  post(data: any, endpoint: any, p0: unknown): Observable<any> { 
    return this.http.post(`${this.apiUrl}/${endpoint}`, data);
  }

  // Generic PUT method
  put(data: any, endpoint: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${endpoint}`, data);
  }

  // Generic DELETE method
  delete(endpoint: any): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${endpoint}`);
  }
   
}
