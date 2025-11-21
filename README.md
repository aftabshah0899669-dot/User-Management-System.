# User Management System

A React-based user dashboard demonstrating advanced data fetching patterns, state management, and modern UI practices.

## Features

- **User Directory**: Browse a list of users fetched from a remote API.
- **Real-time Search**: Filter users by name, email, or username instantly.
- **Detailed Views**: Select a user to view their comprehensive profile (Company, Address, Contact).
- **Dynamic Content**: Automatically fetch and display posts for the selected user.
- **Responsive Design**: A split-pane layout that adapts to different screen sizes.
- **Polished UI**: Built with Tailwind CSS for a clean, modern aesthetic.

## Technical Implementation

This project fulfills the "Assignment 2" requirements by utilizing React hooks and asynchronous patterns:

1.  **Effect 1 (Data Initialization)**: Fetches the user list from JSONPlaceholder on component mount. Implements cleanup flags to prevent state updates on unmounted components.
2.  **Effect 2 (Filtering)**: Responds to changes in the `searchQuery` or `users` state to update the `filteredUsers` list. This separates the filtering logic from the rendering logic.
3.  **Effect 3 (Dependent Fetching)**: Triggers when `selectedUser` changes to fetch that specific user's posts. Handles loading states specifically for the detail view without affecting the list view.

## Tech Stack

- **React 18**: Core library using Functional Components and Hooks.
- **TypeScript**: For type safety and better developer experience.
- **Tailwind CSS**: For utility-first styling.
- **Lucide React**: For consistent and beautiful iconography.
- **JSONPlaceholder**: As the mock backend API.

## API Endpoints Used

- `GET /users`: Retrieve the list of all users.
- `GET /users/{id}/posts`: Retrieve posts for a specific user.

## How to Run

Since this project uses standard web technologies without a complex build step (assuming a standard Create React App or Vite environment):

1.  Ensure you have `node` and `npm` installed.
2.  Install dependencies (if using a package manager):
    ```bash
    npm install react react-dom lucide-react
    ```
3.  Start the development server.

*Note: This code is designed to be dropped into a standard React setup.*
