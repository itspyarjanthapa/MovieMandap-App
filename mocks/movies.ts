export interface Movie {
  id: string;
  title: string;
  poster: string;
  backdrop: string;
  rating: number;
  year: number;
  duration: number;
  genres: string[];
  description: string;
  trailerUrl: string;
  director: string;
  cast: string[];
}

export const GENRES = [
  "Action",
  "Adventure",
  "Animation",
  "Comedy",
  "Crime",
  "Documentary",
  "Drama",
  "Fantasy",
  "Horror",
  "Mystery",
  "Romance",
  "Sci-Fi",
  "Thriller",
];

export const MOVIES: Movie[] = [
  {
    id: "1",
    title: "Dune: Part Two",
    poster: "https://images.unsplash.com/photo-1509281373149-e957c6296406?w=400&h=600&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1509281373149-e957c6296406?w=800&h=400&fit=crop",
    rating: 8.8,
    year: 2024,
    duration: 166,
    genres: ["Sci-Fi", "Adventure", "Drama"],
    description: "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.",
    trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    director: "Denis Villeneuve",
    cast: ["Timothée Chalamet", "Zendaya", "Rebecca Ferguson"],
  },
  {
    id: "2",
    title: "Oppenheimer",
    poster: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800&h=400&fit=crop",
    rating: 8.6,
    year: 2023,
    duration: 180,
    genres: ["Drama", "History"],
    description: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.",
    trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    director: "Christopher Nolan",
    cast: ["Cillian Murphy", "Emily Blunt", "Matt Damon"],
  },
  {
    id: "3",
    title: "The Batman",
    poster: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400&h=600&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=800&h=400&fit=crop",
    rating: 7.9,
    year: 2022,
    duration: 176,
    genres: ["Action", "Crime", "Drama"],
    description: "When the Riddler, a sadistic serial killer, begins murdering key political figures in Gotham, Batman is forced to investigate.",
    trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    director: "Matt Reeves",
    cast: ["Robert Pattinson", "Zoë Kravitz", "Paul Dano"],
  },
  {
    id: "4",
    title: "Everything Everywhere All at Once",
    poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=600&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&h=400&fit=crop",
    rating: 8.1,
    year: 2022,
    duration: 139,
    genres: ["Action", "Adventure", "Comedy"],
    description: "An aging Chinese immigrant is swept up in an insane adventure, where she alone can save the world.",
    trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    director: "Daniel Kwan",
    cast: ["Michelle Yeoh", "Stephanie Hsu", "Ke Huy Quan"],
  },
  {
    id: "5",
    title: "Barbie",
    poster: "https://images.unsplash.com/photo-1514533212735-5df27d970db9?w=400&h=600&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1514533212735-5df27d970db9?w=800&h=400&fit=crop",
    rating: 7.3,
    year: 2023,
    duration: 114,
    genres: ["Comedy", "Adventure", "Fantasy"],
    description: "Barbie and Ken are having the time of their lives in the colorful and seemingly perfect world of Barbie Land.",
    trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    director: "Greta Gerwig",
    cast: ["Margot Robbie", "Ryan Gosling", "America Ferrera"],
  },
  {
    id: "6",
    title: "Guardians of the Galaxy Vol. 3",
    poster: "https://images.unsplash.com/photo-1616530940355-351fabd9524b?w=400&h=600&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1616530940355-351fabd9524b?w=800&h=400&fit=crop",
    rating: 8.0,
    year: 2023,
    duration: 150,
    genres: ["Action", "Adventure", "Sci-Fi"],
    description: "Still reeling from the loss of Gamora, Peter Quill rallies his team to defend the universe and one of their own.",
    trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    director: "James Gunn",
    cast: ["Chris Pratt", "Zoe Saldana", "Dave Bautista"],
  },
  {
    id: "7",
    title: "Spider-Man: Across the Spider-Verse",
    poster: "https://images.unsplash.com/photo-1608889335941-32ac5f2041b9?w=400&h=600&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1608889335941-32ac5f2041b9?w=800&h=400&fit=crop",
    rating: 8.9,
    year: 2023,
    duration: 140,
    genres: ["Animation", "Action", "Adventure"],
    description: "Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People.",
    trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    director: "Joaquim Dos Santos",
    cast: ["Shameik Moore", "Hailee Steinfeld", "Oscar Isaac"],
  },
  {
    id: "8",
    title: "John Wick: Chapter 4",
    poster: "https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=400&h=600&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=800&h=400&fit=crop",
    rating: 8.2,
    year: 2023,
    duration: 169,
    genres: ["Action", "Thriller", "Crime"],
    description: "John Wick uncovers a path to defeating The High Table. But before he can earn his freedom, Wick must face off against a new enemy.",
    trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
    director: "Chad Stahelski",
    cast: ["Keanu Reeves", "Donnie Yen", "Bill Skarsgård"],
  },
  {
    id: "9",
    title: "Inception",
    poster: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&h=600&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=800&h=400&fit=crop",
    rating: 8.8,
    year: 2010,
    duration: 148,
    genres: ["Sci-Fi", "Thriller", "Action"],
    description: "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea.",
    trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
    director: "Christopher Nolan",
    cast: ["Leonardo DiCaprio", "Marion Cotillard", "Tom Hardy"],
  },
  {
    id: "10",
    title: "The Shawshank Redemption",
    poster: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&h=600&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&h=400&fit=crop",
    rating: 9.3,
    year: 1994,
    duration: 142,
    genres: ["Drama"],
    description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
    trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
    director: "Frank Darabont",
    cast: ["Tim Robbins", "Morgan Freeman", "Bob Gunton"],
  },
];

export const getTrendingMovies = () => MOVIES.slice(0, 6);
export const getLatestMovies = () => MOVIES.slice(3, 9);
export const getSuggestedMovies = () => MOVIES.slice(1, 7);
export const getMoviesByGenre = (genre: string) =>
  MOVIES.filter((movie) => movie.genres.includes(genre));
export const getMovieById = (id: string) => MOVIES.find((movie) => movie.id === id);
