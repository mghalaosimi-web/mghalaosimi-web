import type { ButtonHTMLAttributes, ReactNode } from 'react';
import styles from './PublicButton.module.css';

type PublicButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'quiet' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  children: ReactNode;
};

export default function PublicButton({variant='primary',size='md',loading=false,disabled,className='',children,...props}:PublicButtonProps){
  return <button {...props} className={[styles.button,styles[variant],styles[size],className].filter(Boolean).join(' ')} disabled={disabled||loading} aria-busy={loading||undefined}>
    {children}
  </button>;
}
