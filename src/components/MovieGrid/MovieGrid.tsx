import type { Movie } from "../../types/movie";
import MovieCard from "../MovieCard/MovieCard";
import styles from "./MovieGrid.module.css";

export interface MovieGridProps {
  movies: Movie[];
  onSelect: (movie: Movie) => void;
}

export default function MovieGrid({ movies, onSelect }: MovieGridProps) {
  return (
    <ul className={styles.grid}>
      {movies.map((movie) => (
        <li key={movie.id} className={styles.item}>
          <MovieCard movie={movie} onClick={() => onSelect(movie)} />
        </li>
      ))}
    </ul>
  );
}
