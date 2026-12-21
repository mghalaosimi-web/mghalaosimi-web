import type { HTMLAttributes, ReactNode } from 'react';
import styles from './PublicCard.module.css';

type PublicCardProps = HTMLAttributes<HTMLElement> & {
  as?: 'article'|'section'|'div';
  variant?: 'surface'|'raised'|'outline'|'muted';
  children: ReactNode;
};

export default function PublicCard({as='article',variant='surface',className='',children,...props}:PublicCardProps){
  const Element=as;
  return <Element {...props} className={[styles.card,styles[variant],className].filter(Boolean).join(' ')}>{children}</Element>;
}
