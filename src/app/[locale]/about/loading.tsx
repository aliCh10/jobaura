import {Container} from '@/components/ui/Container';
import {LoadingRegion, Skeleton} from '@/components/ui/Skeleton';

export default function Loading() {
  return (
    <LoadingRegion>
      <section className="border-b border-line bg-canvas py-20 sm:py-24">
        <Container>
          <Skeleton className="h-5 w-32 rounded-full" />
          <Skeleton className="mt-6 h-12 w-full max-w-3xl" />
          <Skeleton className="mt-4 h-5 w-full max-w-2xl" />
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Skeleton className="h-12 w-40 rounded-full" />
            <Skeleton className="h-12 w-36 rounded-full" />
          </div>
        </Container>
      </section>

      <section className="border-b border-line bg-canvas py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <Skeleton className="h-5 w-28 rounded-full" />
              <Skeleton className="mt-5 h-9 w-full max-w-lg" />
              <Skeleton className="mt-4 h-5 w-full" />
              <Skeleton className="mt-2 h-5 w-2/3" />
              <div className="mt-8 space-y-5">
                {[0, 1, 2].map((index) => (
                  <div key={index} className="flex gap-4">
                    <Skeleton className="h-9 w-9 shrink-0 rounded-full" />
                    <div className="flex-1">
                      <Skeleton className="h-5 w-40" />
                      <Skeleton className="mt-2 h-4 w-full" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <Skeleton className="min-h-[22rem] rounded-[2rem]" />
          </div>
        </Container>
      </section>

      <section className="border-b border-line bg-surfaceAlt py-20 sm:py-24">
        <Container>
          <Skeleton className="h-5 w-24 rounded-full" />
          <Skeleton className="mt-5 h-9 w-full max-w-md" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {[0, 1, 2, 3].map((index) => (
              <div
                key={index}
                className="rounded-3xl border border-line bg-surface p-6"
              >
                <Skeleton className="h-12 w-12 rounded-2xl" />
                <Skeleton className="mt-5 h-6 w-2/3" />
                <Skeleton className="mt-3 h-4 w-full" />
                <Skeleton className="mt-2 h-4 w-4/5" />
              </div>
            ))}
          </div>
        </Container>
      </section>
    </LoadingRegion>
  );
}
