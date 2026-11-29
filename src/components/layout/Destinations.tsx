import {useTranslations} from 'next-intl';
import {getDestinationImageAvailability} from '@/lib/destination-images';
import {Container} from '@/components/ui/Container';
import {Reveal} from '@/components/ui/Reveal';
import {DestinationExplorer} from './DestinationExplorer';

export function Destinations() {
  const t = useTranslations('Destinations');
  const imageAvailability = getDestinationImageAvailability();

  return (
    <section
      id="destinations"
      className="scroll-mt-24 border-b border-line bg-canvas py-20 sm:py-24"
    >
      <Container>
        <Reveal className="max-w-2xl">
          <p className="inline-flex rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-primary-700 dark:border-white/20 dark:bg-white/10 dark:text-primary-100">
            {t('eyebrow')}
          </p>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {t('title')}
          </h2>
          <p className="mt-4 text-base leading-7 text-ink-muted">
            {t('description')}
          </p>
        </Reveal>
        <DestinationExplorer imageAvailability={imageAvailability} />
      </Container>
    </section>
  );
}
