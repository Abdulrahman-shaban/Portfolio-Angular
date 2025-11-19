import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AboutService {
  private API_URL = 'http://localhost:5000/api/about';

  constructor(private http: HttpClient) { }

  getAbout() {
    return this.http.get(this.API_URL);
  }

  updateAbout(data: any) {
    return this.http.put(this.API_URL, data);
  }
}
