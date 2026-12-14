import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

export const A = '/assets/';
export const EASE = [0.2, 0.7, 0.2, 1];

export function Logo({ small = false }) {
  return (
    <a href="#inicio" className="logo" aria-label="Orion Code Tecnologia, início">
      <img
        src={A + 'brand/logo-horizontal.svg'}
        alt="Orion Code Tecnologia"
        width="500"
        height="120"
        className={small ? 'logo-img-sm' : undefined}
      />
    </a>
  );
}

export function Button({ children, href, onClick, secondary = false, type, ...props }) {
  const cls = 'btn ' + (secondary ? 'btn-secondary' : 'btn-primary');
  const inner = (
    <>
      <span>{children}</span>
      {href ? <ArrowUpRight size={17} strokeWidth={2.2} /> : <ArrowRight size={17} strokeWidth={2.2} />}
    </>
  );
  return href ? (
    <a className={cls} href={href} onClick={onClick} {...props}>
      {inner}
    </a>
  ) : (
    <button className={cls} type={type || 'button'} onClick={onClick} {...props}>
      {inner}
    </button>
  );
}

export function Eyebrow({ children }) {
  return (
    <div className="eyebrow">
      <span aria-hidden="true" /> {children}
    </div>
  );
}

export function Reveal({ children, className = '', delay = 0, y = 26, once = true, ...rest }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-40px 0px' }}
      transition={{ duration: 0.75, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
