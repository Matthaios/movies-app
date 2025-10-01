export class TMDBApiError extends Error {
  constructor(
    message: string,
    public statusCode?: number,
    public endpoint?: string
  ) {
    super(message);
    this.name = "TMDBApiError";
  }
}

export class MovieNotFoundError extends Error {
  constructor(
    public movieId: string,
    message: string = `Movie with ID ${movieId} not found`
  ) {
    super(message);
    this.name = "MovieNotFoundError";
  }
}

