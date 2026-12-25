/** Titolo gigante con la linea sotto: apre tutte le pagine tranne la home. */
export function PageHeader({ title }: { title: string }) {
  return (
    <header className="border-b-[3px] border-current pb-6 lg:pb-8">
      <h1 className="font-display text-[clamp(3.25rem,12vw,10rem)] font-extrabold leading-[0.92] tracking-[-0.04em] max-[359px]:tracking-[-0.055em] dark:text-pop-sole">
        {title}
      </h1>
    </header>
  )
}
