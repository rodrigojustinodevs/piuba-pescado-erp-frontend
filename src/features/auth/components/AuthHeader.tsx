type AuthHeaderProps = Readonly<{ title: string; description: string }>;

export function AuthHeader({ title, description }: AuthHeaderProps) {
  return (
    <header className="mb-8">
      <h1 className="text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
        {title}
      </h1>
      <p className="mt-2 text-pretty text-base text-muted-foreground">{description}</p>
    </header>
  );
}
