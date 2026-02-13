import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map, of } from 'rxjs';
import { Movie } from '../models/movie.interface';

@Injectable({
  providedIn: 'root'
})
export class MovieService {

  private apiUrl = 'https://devsapihub.com/api-movies';
  private KEY = 'movies_key';

  constructor(private http: HttpClient) {}

  getMovies(): Observable<Movie[]> {

    return this.http.get<any[]>(this.apiUrl).pipe(

      map(res => {
        console.log(res);
  const movies = res.slice(0, 20).map(item => ({
    id: item.id,
    title: item.title,
    image: item.poster || item.image || 'https://via.placeholder.com/300x450?text=No+Image',

    synopsis: item.overview || item.description || 'Sin descripción',
    rating: Math.floor(Math.random() * 5) + 1
  }));

  localStorage.setItem(this.KEY, JSON.stringify(movies));
  return movies;
}),


      catchError(error => {
        console.error('Error:', error);

        // Si no hay internet
        const saved = localStorage.getItem(this.KEY);

        if (saved) {
          return of(JSON.parse(saved));
        }

        return of([]);
      })
    );
  }
}