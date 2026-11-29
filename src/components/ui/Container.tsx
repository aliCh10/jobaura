import type {ComponentProps} from 'react';

type ContainerProps = ComponentProps<'div'> & {
  inset?: boolean;
};

export function Container({className = '', inset = false, ...props}: ContainerProps) {
  const padding = inset ? 'px-2 sm:px-4 lg:px-5' : 'px-4 sm:px-6 lg:px-8';

  return (
    <div
      className={`mx-auto w-full max-w-7xl ${padding} ${className}`.trim()}
      {...props}
    />
  );
}
