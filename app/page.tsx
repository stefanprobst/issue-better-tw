import cn from "clsx/lite";

export default function Home() {
  return (
    <div className="
      flex flex-1 flex-col items-center justify-center bg-zinc-50 font-sans
      dark:bg-black
    ">
      <main className="
        flex inline-full max-inline-3xl flex-1 flex-col items-center justify-between
        bg-white px-16 py-32
        sm:items-start
        dark:bg-black
      ">
        <div
          className={cn(
            `
              **:data-[slot=avatar]:me-(--mr-icon)
              **:data-[slot=avatar]:[--avatar-size:--spacing(6)]
              **:data-[slot=avatar]:*:me-(--mr-icon)
              sm:**:data-[slot=avatar]:[--avatar-size:--spacing(5)]
              has-data-[slot=description]:**:data-[slot=avatar]:mbs-1.5
              has-data-[slot=description]:**:data-[slot=avatar]:self-start
            `,
            `
              sm:**:data-[slot=icon]:block-4
              sm:**:data-[slot=icon]:inline-4 [&_[data-slot='icon']:not([class*='text-'])]:text-gray-700
              *:data-[slot=icon]:me-(--mr-icon)
              **:data-[slot=icon]:shrink-0
              **:data-[slot=icon]:block-5
              **:data-[slot=icon]:inline-5
              has-data-[slot=description]:**:data-[slot=icon]:mbs-1
              has-data-[slot=description]:**:data-[slot=icon]:self-start has-data-[slot=description]:**:data-[slot=icon]:block-4
              has-data-[slot=description]:**:data-[slot=icon]:inline-4
            `,
          )}
        />
      </main>
    </div>
  );
}
