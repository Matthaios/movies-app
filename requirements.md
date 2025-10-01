# Valere Margins Frontend Developer Assignment

Hello!

We invite you to complete this assignment for our Frontend Developer position so that we can assess your skill level.

The goal of this assignment is to implement a movie application. The required technology for the implementation is Next.js, TypeScript and any CSS framework.

## Application Requirements

*   Use publicly available API to search movies
    *   Possible APIs to use:
        *   [https://www.themoviedb.org/documentation/api](https://www.themoviedb.org/documentation/api)
        *   [http://www.omdbapi.com/](http://www.omdbapi.com/)

*   Home page (similar to [https://www.justwatch.com/](https://www.justwatch.com/)) displays:
    *   Newest movies
    *   Top 3 movies sorted by streaming services
    *   Popular movies according to genres (max. 10 genres) - Horizontally scrolled
    *   Option to favorite movies and store them in local storage

*   Most watched page
    *   Infinite scroll of movies
    *   Filters for release year, genre and score

*   Movie details page
    *   Page showing the details of the movie
        *   Banner image
        *   Poster image
        *   Title
        *   Description
        *   Score
        *   Genre
        *   Duration
        *   Country
        *   Cast
    *   Option to favorite and unfavorite movies from this page as well
    *   If the user has already favored the movie (for example, on the discovery page) there should be a state showing that this movie has been favored.

### Other:

*   All pages should contain the same navbar components (search and favorites)
*   Favorites should be a dropdown showing a list of the movies the user has favored
*   The navbar should be searchable from all of the pages and show results to the user
    *   **Search requirements:** results should display live as the user types (optimize backend requests), showing a dropdown with results. Movies should be selectable with up and down arrows. On enter press, if no movie is selected, the user is redirected to the search page. If a movie is selected, the user is redirected to the selected movie page.
*   Depending on your approach, you may need some other pages.

### General

*   The application should be responsive (Desktop/Tablet/Mobile) - Use functional components
*   Utilize browser caching
*   Use best practices for code structure
*   Any other page optimization is more than welcome
*   Provide documentation guidelines for the running project locally - Usage of modern JavaScript functionality (ES6+)
*   The application must be dockerized with Docker Compose

### What we will review:

*   Reusability of components
*   Code repetition and optimization
*   Error and exception handling
*   API communication
*   Data management