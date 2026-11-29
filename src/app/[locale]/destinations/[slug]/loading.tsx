import {Container} from '@/components/ui/Container';
import {LoadingRegion, Skeleton} from '@/components/ui/Skeleton';

export default function Loading() {
  return (
    <LoadingRegion>
      <section className="bg-slate-900">
        <div className="relative h-72 sm:h-96">
          <Skeleton className="h-full w-full rounded-none bg-white/10" />
          <div className="absolute inset-x-0 bottom-0">
            <Container className="flex flex-col justify-end pb-10">
              <Skeleton className="h-4 w-32 bg-white/15" />
              <Skeleton className="mt-3 h-12 w-64 bg-white/15" />
            </Container>
          </div>
        </div>
      </section>

      <section className="bg-canvas py-16 sm:py-20">
        <Container>
          <Skeleton className="h-4 w-40" />
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <Skeleton className="h-9 w-full max-w-sm" />
              <Skeleton className="mt-4 h-5 w-full max-w-xl" />
              <Skeleton className="mt-2 h-5 w-2/3 max-w-lg" />
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Skeleton className="h-12 w-40 rounded-full" />
                <Skeleton className="h-12 w-40 rounded-full" />
              </div>
            </div>
            <div className="rounded-3xl border border-line bg-surfaceAlt p-6 sm:p-8">
              <Skeleton className="h-6 w-36" />
              <div className="mt-5 space-y-5">
                {[0, 1, 2, 3].map((index) => (
                  <div key={index}>
                    <Skeleton className="h-3 w-24" />
                    <Skeleton className="mt-2 h-5 w-2/3" />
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
