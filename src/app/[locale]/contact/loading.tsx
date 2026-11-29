import {Container} from '@/components/ui/Container';
import {LoadingRegion, Skeleton} from '@/components/ui/Skeleton';

export default function Loading() {
  return (
    <LoadingRegion>
      <section className="border-b border-line bg-canvas py-20 sm:py-24">
        <Container>
          <Skeleton className="h-5 w-28 rounded-full" />
          <Skeleton className="mt-5 h-10 w-full max-w-md" />
          <Skeleton className="mt-4 h-5 w-full max-w-xl" />

          <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-3xl border border-line bg-surface p-6 shadow-soft sm:p-8">
              <Skeleton className="h-11 w-full rounded-2xl" />
              <Skeleton className="mt-5 h-11 w-full rounded-2xl" />
              <Skeleton className="mt-5 h-28 w-full rounded-2xl" />
              <Skeleton className="mt-6 h-12 w-40 rounded-full" />
            </div>
            <div className="rounded-3xl border border-line bg-surface/60 p-6 sm:p-8">
              <Skeleton className="h-6 w-40" />
              <Skeleton className="mt-3 h-4 w-full" />
              <Skeleton className="mt-2 h-4 w-2/3" />
              <Skeleton className="mt-8 h-4 w-32" />
              <div className="mt-4 space-y-4">
                {[0, 1, 2].map((index) => (
                  <div key={index} className="flex gap-3">
                    <Skeleton className="h-7 w-7 shrink-0 rounded-full" />
                    <Skeleton className="h-6 w-full" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </LoadingRegion>
  );
}
