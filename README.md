# GameVault

GameVault is a video game discovery and collection management application. Users can explore and search for video games, create an account, manage a personal game library, track their playing progress, and maintain a wishlist.

## Setup Instructions

1. Clone the repository:
   ```bash
   git clone
   ```

2. Navigate to the project:
   ```bash
   cd game-vault
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Create a `.env.local` file in the project folder and add:
   ```env
   DATABASE_URL=your_neon_database_connection_string
   RAWG_API_KEY=your_rawg_api_key
   ```

5. Make sure your Neon PostgreSQL database has the required `users`, `library_games`, and `wishlist_games` tables.

6. Start the application:
   ```bash
   npm run dev
   ```

7. Open http://localhost:3000 in your browser.

## Deployed Application

**Live URL:** https://game-vault-9xj7.onrender.com/

## Reflection


### Design Choices

I chose Next.js and React because they allowed me to build the frontend and backend within one project. I organized the backend using Routes, Controllers, and Models to keep API requests, application logic, and database operations separate. I chose PostgreSQL to store user accounts, library games, and wishlist games in organized tables. I also used the RAWG API to retrieve video game information.

### Challenges

One challenge was connecting the application to the Neon PostgreSQL database and making sure information was saved and retrieved correctly. I solved this by creating API routes to communicate with the database and organizing database operations into separate model files.

Another challenge was implementing login, logout, and user registration. I used API routes and cookies to manage basic authentication. I also had to troubleshoot CRUD operations to make sure users could add, update, and remove games successfully.

A further challenge was making sure each user had their own Library and Wishlist. Initially, games were not separated by account, so I had to update the database tables to associate each game with a user ID. I also modified the models and controllers to retrieve and manage games based on the currently logged-in user.

### Learning Outcomes

I learned how to build a full-stack application using Next.js, React, and PostgreSQL. I gained experience creating API routes, implementing CRUD operations, integrating a third-party API, and organizing backend code using Routes, Controllers, and Models. I also learned how to use GitHub for version control and deploy an application using Render.

### Future Work

With more time, I would improve GameVault by:
- Adding password hashing and stronger authentication.
- Adding individual game detail pages.
- Improving game filtering and sorting.
- Allowing users to rate and review games.
- Improving the mobile layout.
