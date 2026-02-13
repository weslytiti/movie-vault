import { Component, OnInit } from '@angular/core';
import { MovieService } from '../services/movie.service';
import { Movie } from '../models/movie.interface';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';



@Component({
  selector: 'app-home',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})

export class HomePage implements OnInit {

  movies: Movie[] = [];
  errorMessage: string = '';

 constructor(
  private movieService: MovieService,
  private router: Router
) {}
goToDetail(movie: Movie) {
  this.router.navigate(['/movie-detail'], {
    state: { movie }
  });
}
filteredMovies: Movie[] = [];

ngOnInit(): void {
  this.movieService.getMovies().subscribe(data => {
    this.movies = data;
    this.filteredMovies = data;
  });
}

filterMovies(event: any) {
  const value = event.target.value?.toLowerCase() || '';

  this.filteredMovies = this.movies.filter(movie =>
    movie.title.toLowerCase().includes(value)
  );
}


  trackById(index: number, item: Movie): number {
    return item.id;
  }
}
