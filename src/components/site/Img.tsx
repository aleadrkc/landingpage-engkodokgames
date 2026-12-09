import type { ImgHTMLAttributes } from 'react';
import { imageSizes, imageSrcSet } from '@/lib/responsive-images';

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> & { src: string; alt: string };

/** Plain <img> wired to the pre-generated responsive variants (static export, no image optimizer). */
export function Img({ src, alt, sizes, loading = 'lazy', decoding = 'async', ...rest }: Props) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      srcSet={imageSrcSet(src)}
      sizes={sizes ?? imageSizes(src)}
      alt={alt}
      loading={loading}
      decoding={decoding}
      {...rest}
    />
  );
}
