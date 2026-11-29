import Image from 'next/image';

export function Brand({inverse = false}: {inverse?: boolean}) {
  return (
    <span className="inline-flex items-center gap-2 sm:gap-2.5">
      <Image
        src="/logo-tight.png"
        alt=""
        aria-hidden="true"
        width={1000}
        height={1000}
        sizes="(max-width: 640px) 40px, (max-width: 1024px) 48px, 52px"
        priority
        className="h-10 w-10 shrink-0 rounded-xl bg-[#0E073E] object-contain ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-105 motion-reduce:transform-none sm:h-12 sm:w-12 lg:h-[3.25rem] lg:w-[3.25rem]"
      />
      <span className="whitespace-nowrap text-[0.8rem] font-bold tracking-tight sm:text-base lg:text-lg">
        <span className={inverse ? 'text-white' : 'text-primary-800'}>Jobaura</span>{' '}
        <span
          className={inverse ? 'font-medium text-gold-300' : 'font-medium text-primary-500'}
        >
          International
        </span>
      </span>
    </span>
  );
}
