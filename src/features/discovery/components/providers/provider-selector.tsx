"use client";
import { cn } from "@/lib/utils";
import { use } from "react";
import { MovieImage } from "@/components/images/Image";
import { Context } from "./provider-context";
export default function SelectProvider() {
  const context = use(Context);

  return (
    <div className="bg-gray-100 p-4 md:p-8 ">
      <div className="flex flex-wrap justify-center-safe gap-4">
        {context.providers?.map((provider) => (
          <div
            key={provider.provider_id}
            className="flex flex-col items-center"
          >
            <button
              onClick={() => context.setProvider(provider.provider_id)}
              className={cn(
                "  opacity-80 hover:opacity-100 transition-opacity duration-300 cursor-pointer w-12 h-12 md:w-16 md:h-16 ",
                context.provider === provider.provider_id &&
                  "outline-2 opacity-100 outline-yellow-500"
              )}
            >
              <MovieImage
                type="logo"
                src={provider.logo_path ?? ""}
                tmdbSize="original"
                width={50}
                height={50}
                className="size-full object-cover"
                alt={provider.provider_name ?? ""}
              />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

