import {Container} from '@/components/ui/Container';
import {LoadingRegion, Skeleton} from '@/components/ui/Skeleton';

export default function Loading() {
  return (
    <LoadingRegion>
      <section className="border-b border-line bg-canvas py-20 sm:py-24">
        <Container>
          <Skeleton className="h-5 w-32 rounded-full" />
          <Skeleton className="mt-5 h-10 w-full max-w-xl" />
          <Skeleton className="mt-4 h-5 w-full max-w-2xl" />

          <div className="mt-12 grid gap-8 lg:grid-cols-[18rem_1fr] lg:gap-10">
            <div className="h-fit rounded-3xl border border-line bg-surface p-6 shadow-soft">
              <Skeleton className="h-6 w-40" />
              <div className="mt-6 space-y-5">
                <Skeleton className="h-12 w-full rounded-xl" />
                <Skeleton className="h-12 w-full rounded-xl" />
                <Skeleton className="h-12 w-full rounded-xl" />
              </div>
              <Skeleton className="mt-6 h-10 w-full rounded-full" />
              <Skeleton className="mt-4 h-4 w-24" />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {[0, 1, 2, 3].map((index) => (
                <div
                  key={index}
                  className="rounded-3xl border border-line bg-surface p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <Skeleton className="h-11 w-11 rounded-xl" />
                    <Skeleton className="h-6 w-20 rounded-full" />
                  </div>
                  <Skeleton className="mt-5 h-6 w-3/4" />
                  <Skeleton className="mt-2 h-4 w-1/3" />
                  <Skeleton className="mt-4 h-4 w-full" />
                  <Skeleton className="mt-2 h-4 w-2/3" />
                  <Skeleton className="mt-4 h-6 w-24 rounded-full" />
                  <Skeleton className="mt-6 h-10 w-28 rounded-full" />
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </LoadingRegion>
  );
}
