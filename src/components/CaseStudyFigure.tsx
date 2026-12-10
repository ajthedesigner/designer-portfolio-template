import Image from "next/image";
import assets from "@/data/sample-assets.json";

export type CaseStudyAsset = keyof typeof assets;

type CaseStudyImage = { src: string; width: number; height: number; page?: number };

type CaseStudyFigureProps = {
  alt: string;
  label?: string;
  format?: "standard" | "screen" | "document" | "map" | "cover";
  eager?: boolean;
} & ({ asset: CaseStudyAsset; image?: never } | { asset?: never; image: CaseStudyImage });

/** Source images are already optimized WebPs. Keep their text at source quality. */
export function CaseStudyFigure(props: CaseStudyFigureProps) {
  const { alt, label, format = "standard", eager = false } = props;
  const image: CaseStudyImage = props.asset === undefined ? props.image : assets[props.asset];
  return (
    <figure className={`case-figure case-figure--${format}`}>
      {label && <p className="case-figure-label">{label}</p>}
      <div
        className="case-figure-stage"
        {...(format === "map" ? { role: "region", tabIndex: 0, "aria-label": `${alt} — scroll horizontally to read` } : {})}
      >
        <Image
          src={image.src}
          alt={alt}
          width={image.width}
          height={image.height}
          unoptimized
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
        />
      </div>
    </figure>
  );
}
