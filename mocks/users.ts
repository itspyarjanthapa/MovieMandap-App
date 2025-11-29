export interface User {
  id: string;
  name: string;
  username: string;
  avatar: string;
  bio: string;
  followers: number;
  following: number;
  reviews: number;
}

export const USERS: User[] = [
  {
    id: "1",
    name: "Alex Chen",
    username: "@alexchen",
    avatar: "https://i.pravatar.cc/150?img=1",
    bio: "Movie buff and critic. Love sci-fi and thriller genres.",
    followers: 1250,
    following: 340,
    reviews: 89,
  },
  {
    id: "2",
    name: "Sarah Johnson",
    username: "@sarahj",
    avatar: "https://i.pravatar.cc/150?img=5",
    bio: "Cinephile | Horror enthusiast | Popcorn lover 🍿",
    followers: 2100,
    following: 567,
    reviews: 145,
  },
  {
    id: "3",
    name: "Marcus Thompson",
    username: "@marcust",
    avatar: "https://i.pravatar.cc/150?img=12",
    bio: "Film student. Analyzing movies one frame at a time.",
    followers: 890,
    following: 234,
    reviews: 67,
  },
  {
    id: "4",
    name: "Emma Davis",
    username: "@emmad",
    avatar: "https://i.pravatar.cc/150?img=9",
    bio: "Romance and drama lover. Netflix addict.",
    followers: 3400,
    following: 890,
    reviews: 201,
  },
  {
    id: "5",
    name: "James Wilson",
    username: "@jameswilson",
    avatar: "https://i.pravatar.cc/150?img=13",
    bio: "Action movie fanatic. Always looking for the next thrill.",
    followers: 1780,
    following: 456,
    reviews: 112,
  },
];

export const CURRENT_USER: User = {
  id: "current",
  name: "You",
  username: "@you",
  avatar: "https://i.pravatar.cc/150?img=33",
  bio: "Movie enthusiast exploring cinema",
  followers: 520,
  following: 180,
  reviews: 34,
};

export const ALL_USERS = [...USERS, CURRENT_USER];

export const getUserById = (id: string) => {
  if (id === "current") return CURRENT_USER;
  return USERS.find((user) => user.id === id);
};
