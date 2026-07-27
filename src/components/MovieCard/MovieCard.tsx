import styles from "./MovieCard.module.css";
import type { Movie } from "../../types/movie";

export interface MovieCardProps {
  movie: Movie;
  onClick: () => void;
}

export default function MovieCard({ movie, onClick }: MovieCardProps) {
  return (
    <div className={styles.card} onClick={onClick}>
      {movie.poster_path ? (
        <img
          className={styles.image}
          src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
          alt={movie.title}
        />
      ) : (
        <div className={styles.placeholder}>No image</div>
      )}

      <h3 className={styles.title}>{movie.title}</h3>
      <p className={styles.date}>{movie.release_date}</p>
    </div>
  );
}
