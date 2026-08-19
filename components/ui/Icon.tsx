'use client';

import { config, type IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBehance, faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import {
  faArrowLeft,
  faArrowRight,
  faArrowUp,
  faArrowUpRightFromSquare,
  faBriefcase,
  faCheck,
  faChevronDown,
  faCircleCheck,
  faCode,
  faDiagramProject,
  faDroplet,
  faEnvelope,
  faFileLines,
  faFlask,
  faGraduationCap,
  faLayerGroup,
  faLeaf,
  faLocationDot,
  faMagnifyingGlass,
  faMobileScreen,
  faPalette,
  faPaperPlane,
  faPenRuler,
  faPeopleGroup,
  faPlug,
  faSwatchbook,
  faTerminal,
  faTriangleExclamation,
  faXmark,
} from '@fortawesome/free-solid-svg-icons';

// The stylesheet is imported once in app/layout.tsx, so Font Awesome must not
// inject a second copy at runtime.
config.autoAddCss = false;

/**
 * All iconography on the site goes through here. Content files store string
 * keys so they stay serialisable, and this is the only module that knows which
 * Font Awesome definition each key maps to.
 */
export const icons = {
  'arrow-left': faArrowLeft,
  'arrow-right': faArrowRight,
  'arrow-up': faArrowUp,
  'external-link': faArrowUpRightFromSquare,
  behance: faBehance,
  briefcase: faBriefcase,
  check: faCheck,
  'chevron-down': faChevronDown,
  'circle-check': faCircleCheck,
  code: faCode,
  'diagram-project': faDiagramProject,
  droplet: faDroplet,
  envelope: faEnvelope,
  'file-lines': faFileLines,
  flask: faFlask,
  github: faGithub,
  'graduation-cap': faGraduationCap,
  'layer-group': faLayerGroup,
  leaf: faLeaf,
  linkedin: faLinkedin,
  'location-dot': faLocationDot,
  'magnifying-glass': faMagnifyingGlass,
  'mobile-screen': faMobileScreen,
  palette: faPalette,
  'paper-plane': faPaperPlane,
  'pen-ruler': faPenRuler,
  'people-group': faPeopleGroup,
  plug: faPlug,
  swatchbook: faSwatchbook,
  terminal: faTerminal,
  warning: faTriangleExclamation,
  xmark: faXmark,
} satisfies Record<string, IconDefinition>;

export type IconName = keyof typeof icons;

type IconProps = {
  name: IconName;
  className?: string;
  /** Set only when the icon carries meaning no nearby text conveys. */
  label?: string;
  fixedWidth?: boolean;
};

export function Icon({ name, className, label, fixedWidth }: IconProps) {
  return (
    <FontAwesomeIcon
      icon={icons[name]}
      className={className ? `fa-icon ${className}` : 'fa-icon'}
      fixedWidth={fixedWidth}
      // Decorative by default: the surrounding text already says it.
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? 'img' : undefined}
    />
  );
}
