export function SectionHeading({ title, text }: { title: string; text: string }) {
  return (
    <div className="mx-auto mb-6 max-w-2xl text-center md:mb-12">
      <h2 className="mb-2 text-2xl font-bold text-primary md:text-4xl">{title}</h2>
      <p className="text-muted-foreground">{text}</p>
    </div>
  );
}
