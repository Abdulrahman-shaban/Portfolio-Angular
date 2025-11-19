import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class ServiceService {
  private API_URL = 'http://localhost:5000/api/services';

  constructor(private http: HttpClient) { }

  getAll() { return this.http.get(this.API_URL); }
  create(data: any) { return this.http.post(this.API_URL, data); }
  update(id: string, data: any) { return this.http.put(`${this.API_URL}/${id}`, data); }
  delete(id: string) { return this.http.delete(`${this.API_URL}/${id}`); }
}
