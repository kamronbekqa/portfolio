import { ReactNode } from 'react';

interface SectionWrapperProps {
  id: string;
  children: ReactNode;
  className?: string;
}

export const SectionWrapper = ({ id, children, className = '' }: SectionWrapperProps) => {
  return (
    <section
      id={id}
      className={`py-16 px-6 md:px-12 lg:px-24 ${className}`}
    >
      <div className="container mx-auto">{children}</div>
    </section>
  );
};