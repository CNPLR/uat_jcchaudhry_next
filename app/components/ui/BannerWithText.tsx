"use client";

import Image from "next/image";

type BannerProps = {
  alttag: string;
  path: string;
  path1?: string;
  path2?: string;
  path3?: string;
  mobilePath?: string;
  w?: number;
  h?: number;
  priority?: boolean;
  sizes?: string;
  title?: string;

  // Image settings
  originalImage?: boolean;

  // Text overlay properties
  heading?: string;
  subHeading?: string;
  buttonText?: string;
  buttonHighlight?: string;
  buttonHref?: string;
};

export default function BannerWithText({
  title,
  alttag,
  path,
  mobilePath,
  w = 1200,
  h = 560,
  priority = false,
  sizes = "100vw",
  originalImage = false,
  heading,
  subHeading,
  buttonText,
  buttonHighlight,
  buttonHref,
}: BannerProps) {
  const imageSrc = path;
  const mobileImageSrc = mobilePath || imageSrc;

  // Common image properties
  const imageProps = {
    width: w,
    height: h,
    quality: 100,
    priority,
    fetchPriority: priority ? ("high" as const) : ("auto" as const),
    sizes,
    unoptimized: originalImage,
  };

  return (
    <div className="relative w-full overflow-hidden">

      {/* Desktop Banner */}
      <Image
        src={imageSrc}
        title={title || alttag}
        alt={alttag}
        {...imageProps}
        className="hidden md:block w-full h-auto object-contain"
      />

      {/* Mobile Banner */}
      <Image
        src={mobileImageSrc}
        title={title || alttag}
        alt={mobilePath ? alttag : ""}
        {...imageProps}
        className="block md:hidden w-full h-auto object-contain"
      />

      {/* Dynamic Text Overlay */}
      {(heading || subHeading || buttonText) && (
        <div
          className="
            absolute
            left-[31%]
            top-[25%]
            w-[35%]
            text-center
            flex flex-col
            items-center
          "
        >
          {/* Heading */}
          {(heading || subHeading) && (
            <h1
              className="
                text-white
                font-bold
                font-serif
                leading-[1.08]
                text-[clamp(12px,3.8vw,72px)]
              "
            >
              {heading}

              {subHeading && (
                <>
                  <br />
                  {subHeading}
                </>
              )}
            </h1>
          )}

          {/* CTA Button */}
          {buttonText && (
            <a
              href={buttonHref || "#"}
              className=" mt-[3%]
                flex
                items-center
                justify-center
                rounded-2xl
                bg-purple-800
                text-white
                px-5
                py-3
                w-fit
                text-[clamp(9px,1.6vw,30px)]
                leading-tight
                transition-colors
                hover:bg-purple-900
              "
            >
                          <span className="flex flex-col items-center justify-center">
                              <span>{buttonText}</span>

                              {buttonHighlight && (
                                  <span className="text-yellow-400 -pt-1">
                                      {buttonHighlight}
                                  </span>
                              )}
                          </span>
            </a>
          )}
        </div>
      )}
    </div>
  );
}
