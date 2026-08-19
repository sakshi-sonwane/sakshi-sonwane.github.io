import { Icon, type IconName } from './Icon';

type SectionHeaderProps = {
  eyebrow: string;
  icon: IconName;
  title: string;
  description?: string;
  /** Wired to the section's aria-labelledby. */
  id: string;
};

export function SectionHeader({ eyebrow, icon, title, description, id }: SectionHeaderProps) {
  return (
    <header className="section-header will-reveal">
      <p className="eyebrow">
        <Icon name={icon} />
        {eyebrow}
      </p>
      <h2 id={id}>{title}</h2>
      <div className="rule" aria-hidden="true" />
      {description ? <p>{description}</p> : null}
    </header>
  );
}
