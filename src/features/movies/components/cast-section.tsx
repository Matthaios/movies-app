"use client";

import { Container } from "@/components/elements/container";
import { Heading } from "@/components/elements/heading";
import { Section } from "@/components/elements/section";
import { Text } from "@/components/elements/text";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import type { Cast } from "@/lib/tmdb";
import Image from "next/image";

interface CastProps {
  cast: Cast[];
}

export const CastSection = ({ cast }: CastProps) => {
  return (
    <Section size="sm">
      <Container>
        <div className="flex w-full flex-col justify-between md:flex-row">
          <div className="flex flex-1 flex-col">
            <Heading as="h2" headingSize="h2">
              Cast
            </Heading>
          </div>
        </div>
        {cast.length === 0 && (
          <div className="flex flex-1 flex-col">
            <Text>No cast found</Text>
          </div>
        )}
        {cast.length > 0 && (
          <Carousel
            className="mt-8"
            opts={{
              align: "start",
              slidesToScroll: 2,
              breakpoints: {
                "(min-width: 768px)": { slidesToScroll: 3 },
                "(min-width: 1024px)": { slidesToScroll: 4 },
              },
            }}
          >
            <CarouselContent>
              {cast.map((person) => (
                <CarouselItem
                  key={person.id}
                  className="pl-4 basis-2/5 md:basis-2/7 lg:basis-1/8"
                >
                  <div className="aspect-square w-full overflow-hidden ">
                    {person.profile_path ? (
                      <Image
                        src={`https://image.tmdb.org/t/p/w500${
                          person.profile_path || ""
                        }`}
                        alt={person.name || "Unknown"}
                        width={200}
                        height={200}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                        <span className="text-gray-500 text-sm">No Photo</span>
                      </div>
                    )}
                  </div>
                  <div className="text-center">
                    <h3 className="text-lg font-semibold text-gray-900 truncate">
                      {person.name}
                    </h3>
                    <p className="text-sm text-gray-600 truncate">
                      {person.character || person.known_for_department}
                    </p>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="md:flex mt-8   gap-4 hidden">
              {" "}
              <CarouselPrevious className="static" />
              <CarouselNext className="static" />
            </div>
          </Carousel>
        )}
      </Container>
    </Section>
  );
};

