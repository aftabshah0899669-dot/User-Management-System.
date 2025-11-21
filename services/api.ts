import { User, Post } from '../types';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

export const getUsers = async (): Promise<User[]> => {
  const response = await fetch(`${BASE_URL}/users`);
  if (!response.ok) {
    throw new Error(`Failed to fetch users: ${response.statusText}`);
  }
  return response.json();
};

export const getUserPosts = async (userId: number): Promise<Post[]> => {
  const response = await fetch(`${BASE_URL}/users/${userId}/posts`);
  if (!response.ok) {
    throw new Error(`Failed to fetch posts for user ${userId}: ${response.statusText}`);
  }
  return response.json();
};
