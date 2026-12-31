import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';

export const whatsappUrl = `https://wa.me/5544999162314?text=${encodeURIComponent('Olá, Driely! Gostaria de saber mais sobre suas consultorias de imagem e posicionamento.')}`;

export function Monogram({ className = '' }: { className?: string }) {
  return <span className={`monogram ${className}`} aria-hidden="true"><span>D</span><span>C</span></span>;
}

export function ContactButton({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <a className={`contact-button ${light ? 'contact-button-light' : ''}`} href={whatsappUrl} target="_blank" rel="noopener noreferrer">{children}<ArrowUpRight size={17} strokeWidth={1.4} aria-hidden="true" /></a>;
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow"><span aria-hidden="true" />{children}</p>;
}
