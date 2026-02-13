import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { HomePage } from './home/home.page';
import { MovieDetailPage } from './pages/movie-detail/movie-detail.page';

const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'movie-detail', component: MovieDetailPage }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })],
  exports: [RouterModule]
})
export class AppRoutingModule {}
