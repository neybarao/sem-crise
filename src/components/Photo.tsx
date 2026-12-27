import React from 'react';

const WIDTHS = [480, 800, 1248];

const srcSet = (name: string, format: 'avif' | 'webp') =>
  WIDTHS.map((width) => `/fotos/${name}-${width}.${format} ${width}w`).join(', ');

interface PhotoProps {
  /** Nome do original em photos/, sem extensão. */
  name: string;
  /** Vazio quando a foto só ambienta e não informa nada. */
  alt: string;
  sizes: string;
  /** Proporção do original: 3:2, ou 16:9 nas fotos de fundo. */
  ratio?: '3:2' | '16:9';
  className?: string;
  /** Só para a foto visível ao abrir a página. */
  priority?: boolean;
}

export const Photo: React.FC<PhotoProps> = ({
  name,
  alt,
  sizes,
  ratio = '3:2',
  className,
  priority = false,
}) => (
  <picture>
    <source type="image/avif" srcSet={srcSet(name, 'avif')} sizes={sizes} />
    <img
      className={className ? `photo ${className}` : 'photo'}
      src={`/fotos/${name}-1248.webp`}
      srcSet={srcSet(name, 'webp')}
      sizes={sizes}
      width={1248}
      height={ratio === '3:2' ? 832 : 702}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
    />
  </picture>
);
