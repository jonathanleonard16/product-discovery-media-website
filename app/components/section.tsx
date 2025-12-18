export default function Section({
  children,
  id,
}: {
  children?: React.ReactNode;
  id?: string;
}) {
  return (
    <section className="min-h-dvh flex flex-col justify-center" id={id}>
      {children}
    </section>
  );
}
