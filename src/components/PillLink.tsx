import React from 'react';
import Link from 'next/link';

/** Seta do botão. No hover, uma sai pela direita enquanto a outra entra. */
export const PillArrow: React.FC = () => (
  <span className="pill-arrow" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
);

interface PillLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  size?: 'sm' | 'md';
}

export const PillLink: React.FC<PillLinkProps> = ({
  href,
  size = 'md',
  className = '',
  children,
  ...props
}) => {
  const classes = `pill ${size === 'sm' ? 'pill-sm' : ''} ${className}`.trim();
  const content = (
    <>
      <span>{children}</span>
      <PillArrow />
    </>
  );

  return href.startsWith('/') ? (
    <Link href={href} className={classes} {...props}>
      {content}
    </Link>
  ) : (
    <a href={href} className={classes} {...props}>
      {content}
    </a>
  );
};
