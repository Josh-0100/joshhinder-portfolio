export default function ParallaxBackdrop({ orbs = 2 }: { orbs?: 1 | 2 }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="backdrop-dots parallax-sm absolute -inset-y-1/4 inset-x-0" />
      <div className="parallax-md absolute -inset-y-1/4 inset-x-0">
        <div className="backdrop-orb absolute -left-56 top-0 size-[46rem] rounded-full" />
        {orbs === 2 && <div className="backdrop-orb absolute -right-40 top-1/2 size-[34rem] rounded-full" />}
      </div>
    </div>
  )
}
