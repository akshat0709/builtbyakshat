interface Props {
  cmd: string;
  title: string;
  children?: React.ReactNode;
}

export function PageHead({ cmd, title, children }: Props) {
  return (
    <header className="mb-8 pt-6">
      <p className="label mb-1">$ cd {cmd}</p>
      <h1 className="text-3xl sm:text-4xl md:text-5xl">{title}</h1>
      {children && <div className="mt-3 max-w-2xl text-base leading-relaxed text-cream/80">{children}</div>}
    </header>
  );
}
