"use client";
import NextImage, { ImageProps } from "next/image";
// Define TMDB sizes as a map
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const TMDB_SIZES = {
  backdrop: [300, 780, 1280] as const,
  logo: [45, 92, 154, 185, 300, 500] as const,
  poster: [92, 154, 185, 342, 500, 780] as const,
  profile: [45, 185] as const,
  still: [92, 185, 300] as const,
} as const;

type TMDBType = keyof typeof TMDB_SIZES;

 type SizesFor<T extends TMDBType> = (typeof TMDB_SIZES)[T][number] | "original";

// TMDB image loader
const tmdbImageLoader = ({
  src,
  tmdbSize,
}: {
  src: string;
  tmdbSize: number | "original";
}) => {
  if (tmdbSize === "original") {
    return `https://image.tmdb.org/t/p/original${src}`;
  }
  return `https://image.tmdb.org/t/p/w${tmdbSize}${src}`;
};

// MovieImage props: generic on the image type
type MovieImageProps<T extends TMDBType> = Omit<
  ImageProps,
  "loader" | "src"
> & {
  src: string;
  type: T;
  tmdbSize: SizesFor<T>;
};

// Single MovieImage Component
export function MovieImage<T extends TMDBType>({
  src,
  tmdbSize,
  className,
  style,
  ...restProps
}: MovieImageProps<T>) {
  if (!src) {
    return null;
  }

  return (
    <NextImage

      loader={(loaderProps) =>
        tmdbImageLoader({
          ...loaderProps,
          tmdbSize,
        })
      }
      src={src}
      className={className}
      style={style}
      {...restProps}
    />
  );
}

