export default function Section({
  children,
  id,
}: {
  children?: React.ReactNode;
  id?: string;
}) {
  return (
    <section className="h-screen flex flex-col justify-center" id={id}>
      {children}
    </section>
  );
}
