export interface Reply {
  id: string;
  userId: string;
  content: string;
  timestamp: Date;
  likes: number;
}

export interface Review {
  id: string;
  movieId: string;
  userId: string;
  rating: number;
  content: string;
  timestamp: Date;
  likes: number;
  replies: Reply[];
}

export const REVIEWS: Review[] = [
  {
    id: "r1",
    movieId: "1",
    userId: "1",
    rating: 9,
    content: "Absolutely stunning visuals and epic storytelling. Denis Villeneuve has outdone himself. The desert scenes are breathtaking!",
    timestamp: new Date(2024, 2, 15),
    likes: 234,
    replies: [
      {
        id: "rp1",
        userId: "2",
        content: "Couldn't agree more! The cinematography was incredible.",
        timestamp: new Date(2024, 2, 15, 14, 30),
        likes: 45,
      },
      {
        id: "rp2",
        userId: "3",
        content: "Zendaya's performance was outstanding!",
        timestamp: new Date(2024, 2, 16, 10, 15),
        likes: 32,
      },
    ],
  },
  {
    id: "r2",
    movieId: "1",
    userId: "4",
    rating: 8,
    content: "Great sequel! Though the pacing felt a bit slow in the middle, the ending made up for it completely.",
    timestamp: new Date(2024, 2, 20),
    likes: 156,
    replies: [],
  },
  {
    id: "r3",
    movieId: "2",
    userId: "2",
    rating: 10,
    content: "A masterpiece from Nolan. Cillian Murphy delivers the performance of a lifetime. This is cinema at its finest.",
    timestamp: new Date(2023, 7, 10),
    likes: 567,
    replies: [
      {
        id: "rp3",
        userId: "5",
        content: "The sound design was phenomenal too!",
        timestamp: new Date(2023, 7, 11, 9, 0),
        likes: 78,
      },
    ],
  },
  {
    id: "r4",
    movieId: "3",
    userId: "5",
    rating: 8,
    content: "Robert Pattinson brings a new, darker edge to Batman. The detective work in this movie is something we haven't seen before.",
    timestamp: new Date(2022, 2, 5),
    likes: 389,
    replies: [],
  },
  {
    id: "r5",
    movieId: "4",
    userId: "3",
    rating: 9,
    content: "Mind-blowing and emotionally profound. This movie is unlike anything I've ever seen. Michelle Yeoh is incredible!",
    timestamp: new Date(2022, 3, 12),
    likes: 445,
    replies: [
      {
        id: "rp4",
        userId: "1",
        content: "The multiverse concept was executed perfectly!",
        timestamp: new Date(2022, 3, 13, 15, 20),
        likes: 56,
      },
    ],
  },
  {
    id: "r6",
    movieId: "7",
    userId: "4",
    rating: 10,
    content: "The animation is absolutely gorgeous! Every frame is a work of art. Can't wait for the next part!",
    timestamp: new Date(2023, 5, 8),
    likes: 678,
    replies: [
      {
        id: "rp5",
        userId: "2",
        content: "The score by Daniel Pemberton is also amazing!",
        timestamp: new Date(2023, 5, 9, 11, 30),
        likes: 89,
      },
      {
        id: "rp6",
        userId: "3",
        content: "Miles' journey in this one is so emotional.",
        timestamp: new Date(2023, 5, 10, 14, 0),
        likes: 67,
      },
    ],
  },
  {
    id: "r7",
    movieId: "8",
    userId: "5",
    rating: 9,
    content: "The action choreography is insane! Every fight scene is a masterclass. Keanu Reeves is back at his best.",
    timestamp: new Date(2023, 2, 25),
    likes: 523,
    replies: [],
  },
  {
    id: "r8",
    movieId: "9",
    userId: "1",
    rating: 10,
    content: "Still holds up after all these years. The concept is brilliant and the execution is flawless. Nolan's best work.",
    timestamp: new Date(2024, 0, 15),
    likes: 891,
    replies: [
      {
        id: "rp7",
        userId: "4",
        content: "That ending still gives me chills!",
        timestamp: new Date(2024, 0, 16, 13, 45),
        likes: 123,
      },
    ],
  },
];

export const getReviewsByMovieId = (movieId: string) =>
  REVIEWS.filter((review) => review.movieId === movieId);

export const getReviewsByUserId = (userId: string) =>
  REVIEWS.filter((review) => review.userId === userId);

export const getReviewById = (id: string) =>
  REVIEWS.find((review) => review.id === id);
