import {Container} from '@/components/ui/Container';
import {LoadingRegion, Skeleton} from '@/components/ui/Skeleton';

export default function Loading() {
  return (
    <LoadingRegion>
      <section className="border-b border-primary-100 bg-gradient-to-br from-primary-50 via-white to-primary-100 dark:border-white/10 dark:from-primary-600 dark:via-primary-700 dark:to-primary-900">
        <Container className="py-20 sm:py-28 lg:py-32">
          <Skeleton className="h-7 w-48 rounded-full" />
          <Skeleton className="mt-6 h-12 w-full max-w-2xl" />
          <Skeleton className="mt-6 h-5 w-full max-w-xl" />
          <Skeleton className="mt-3 h-5 w-2/3 max-w-lg" />
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Skeleton className="h-12 w-44 rounded-full" />
            <Skeleton className="h-12 w-44 rounded-full" />
          </div>
        </Container>
      </section>

      <section className="border-b border-line bg-surfaceAlt py-12 sm:py-14">
        <Container>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[0, 1, 2, 3].map((index) => (
              <div
                key={index}
                className="rounded-3xl border border-line bg-surface p-6 shadow-soft"
              >
                <Skeleton className="h-12 w-12 rounded-2xl" />
                <Skeleton className="mt-5 h-9 w-24" />
                <Skeleton className="mt-2 h-4 w-32" />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-line bg-canvas py-20 sm:py-24">
        <Container>
          <Skeleton className="h-5 w-32 rounded-full" />
          <Skeleton className="mt-5 h-9 w-72" />
          <Skeleton className="mt-4 h-5 w-full max-w-xl" />
          <div className="mt-10 rounded-3xl border border-line bg-surface p-4">
            <Skeleton className="h-14 w-full rounded-2xl" />
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2, 3, 4, 5].map((index) => (
              <div
                key={index}
                className="overflow-hidden rounded-3xl border border-line bg-surface"
              >
                <Skeleton className="aspect-[16/10] w-full rounded-none" />
                <div className="p-6">
                  <Skeleton className="h-6 w-2/3" />
                  <Skeleton className="mt-3 h-4 w-full" />
                  <Skeleton className="mt-2 h-4 w-4/5" />
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </LoadingRegion>
  );
}
