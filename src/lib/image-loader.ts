type LoaderArgs = { src: string; width: number };

/**
 * Image loader used by every next/image on the site. All photos are local
 * files in /public/images and are served as they are (no resizing service,
 * no image-optimisation quota). Export them at the sizes listed in the README.
 *
 * Remote URLs are refused so a stray external image can't slip into the site.
 * The `w` parameter only satisfies next/image's loader contract; the file is
 * the same at every width.
 */
export default function imageLoader({ src, width }: LoaderArgs) {
  if (!src.startsWith("/")) {
    throw new Error(`Image "${src}" must be a local file in /public, e.g. "/images/hero.jpg".`);
  }
  return `${src}?w=${width}`;
}
