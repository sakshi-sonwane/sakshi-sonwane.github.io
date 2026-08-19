'use client';

import Link from 'next/link';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { Icon, type IconName } from './Icon';
import { pressable } from '@/lib/animations/variants';

type Variant = 'primary' | 'secondary' | 'ghost';

type CommonProps = {
  children: React.ReactNode;
  variant?: Variant;
  icon?: IconName;
  iconPosition?: 'left' | 'right';
  size?: 'md' | 'sm';
  className?: string;
};

const classFor = (variant: Variant, size: 'md' | 'sm', extra?: string) =>
  ['btn', variant === 'primary' ? 'btn-primary' : variant === 'ghost' ? 'btn-ghost' : '', size === 'sm' ? 'btn-sm' : '', extra]
    .filter(Boolean)
    .join(' ');

const MotionLink = motion.create(Link);

// Motion's own props for a <button> rather than the raw DOM ones: it redefines
// the drag and animation handlers, so mixing the two sets conflicts.
type ButtonAsButton = CommonProps &
  Omit<HTMLMotionProps<'button'>, 'children' | 'className' | 'ref'> & { href?: undefined };

type ButtonAsLink = CommonProps & {
  href: string;
  /** Set for hash links inside the page and any http(s) destination. */
  external?: boolean;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  'aria-label'?: string;
};

/**
 * One button, three looks. Hover and press feel come from Framer Motion so the
 * micro-interaction is identical whether it renders as <button> or <a>.
 */
export function Button(props: ButtonAsButton | ButtonAsLink) {
  const { children, variant = 'secondary', icon, iconPosition = 'right', size = 'md', className } = props;

  const content = (
    <>
      {icon && iconPosition === 'left' ? <Icon name={icon} /> : null}
      <span>{children}</span>
      {icon && iconPosition === 'right' ? <Icon name={icon} /> : null}
    </>
  );

  if ('href' in props && props.href) {
    const { href, external, onClick, ...rest } = props as ButtonAsLink;
    const isHash = href.startsWith('#');
    const isExternal = external ?? /^https?:|^mailto:/.test(href);

    if (isHash || isExternal) {
      return (
        <motion.a
          href={href}
          onClick={onClick}
          className={classFor(variant, size, className)}
          target={isExternal && !href.startsWith('mailto:') ? '_blank' : undefined}
          rel={isExternal && !href.startsWith('mailto:') ? 'noreferrer noopener' : undefined}
          aria-label={rest['aria-label']}
          {...pressable}
        >
          {content}
        </motion.a>
      );
    }

    return (
      <MotionLink href={href} onClick={onClick} className={classFor(variant, size, className)} {...pressable}>
        {content}
      </MotionLink>
    );
  }

  const { children: _children, variant: _v, icon: _i, iconPosition: _ip, size: _s, className: _c, ...buttonProps } =
    props as ButtonAsButton;

  return (
    <motion.button type="button" className={classFor(variant, size, className)} {...pressable} {...buttonProps}>
      {content}
    </motion.button>
  );
}
