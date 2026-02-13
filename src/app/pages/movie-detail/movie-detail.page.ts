import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { Movie } from '../../models/movie.interface';


@Component({
  selector: 'app-movie-detail',
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: './movie-detail.page.html',
  styleUrls: ['./movie-detail.page.scss'],
})
export class MovieDetailPage {

  movie!: Movie;

  constructor() {
    const nav = history.state;
    this.movie = nav.movie;
  }
}

