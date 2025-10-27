import { Component, OnInit } from '@angular/core';
import { Movie } from '../../models/movie.model';
import { MovieService } from '../../services/movie.service';

@Component({
  selector: 'app-catalog',
  templateUrl: './catalog.component.html',
  styleUrls: ['./catalog.component.scss']
})
export class CatalogComponent implements OnInit {
  movies: Movie[] = [];
  filteredMovies: Movie[] = [];
  isLoading = false;
  error = '';
  searchQuery = '';

  constructor(private movieService: MovieService) {}

  ngOnInit() {
    this.loadMovies();
  }

  loadMovies() {
    this.isLoading = true;
    this.error = '';

    this.movieService.getMovies().subscribe({
      next: (movies) => {
        this.movies = movies;
        this.filteredMovies = movies;
        this.isLoading = false;
      },
      error: (error) => {
        this.error = 'Ошибка загрузки фильмов. Пожалуйста, попробуйте позже.';
        this.isLoading = false;
        console.error('Error loading movies:', error);
      }
    });
  }

  onSearch(query: string) {
    this.searchQuery = query;
    
    if (!query.trim()) {
      this.filteredMovies = this.movies;
      return;
    }

    this.isLoading = true;
    this.movieService.searchMovies(query).subscribe({
      next: (movies) => {
        this.filteredMovies = movies;
        this.isLoading = false;
      },
      error: (error) => {
        this.error = 'Ошибка поиска фильмов';
        this.isLoading = false;
      }
    });
  }

  trackByMovieId(index: number, movie: Movie): number {
    return movie.id;
  }
}