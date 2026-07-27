import axios from "axios";
import type { Movie } from "../types/movie";

const API_URL = "https://api.themoviedb.org/3/search/movie";

export interface FetchMoviesResponse {
  results: Movie[];
  total_pages: number;
}

export async function fetchMovies(query: string, page: number): Promise<FetchMoviesResponse> {
  const token = import.meta.env.VITE_TMDB_API_KEY;

  const response = await axios.get<FetchMoviesResponse>(API_URL, {
    params: { query, page },
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
}
