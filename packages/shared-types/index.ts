export interface User {
  id: string;
  email: string;
  role: 'admin' | 'customer';
}

export interface Game {
  id: string;
  title: string;
  genre: string;
}
