# GameVault

GameVault is a full-stack game discovery and collection management application built with Next.js. Users can explore games, create an account, manage their personal game library, and maintain a wishlist.

## Setup Instructions

1. Clone the repository.
2. Install the project dependencies:

   ```bash
   npm install
   ```

3. Create a `.env.local` file in the project root and add the following environment variables:

   ```env
   DATABASE_URL=your_neon_database_url
   RAWG_API_KEY=your_rawg_api_key
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployed Application

**Hosting Platform:** Render

**Live Application URL:** https://game-vault-9xj7.onrender.com

## Reflection

### Design Choices

I chose Next.js because it allows me to build both the frontend and backend within one framework. I used the App Router and organized the backend into routes, controllers, and models to keep the code organized and easier to maintain. I chose PostgreSQL through Neon for the database because it provides a structured way to store user accounts, game library information, and wishlist data.

### Challenges

One challenge was connecting the frontend, backend API routes, and PostgreSQL database. I addressed this by organizing database operations into models and handling requests through controllers and API routes. Another challenge was implementing authentication and integrating the RAWG API to retrieve game information. I also had to configure environment variables and deployment settings to get the application running on Render.

### Learning Outcomes

Through this project, I learned how to develop a full-stack application using Next.js, create and test REST API endpoints, connect an application to a PostgreSQL database, organize backend code, implement basic authentication, and deploy a web application using Render. I also gained experience working with an external API.

### Future Work

With more time, I would improve authentication security, make sure each user's library and wishlist are fully separated, add more game filtering and sorting options, and improve the overall user interface.
