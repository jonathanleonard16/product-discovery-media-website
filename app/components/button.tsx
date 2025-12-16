export default function Button({
  children,
  className = "",
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <button
      className={`px-5 py-3 bg-gry4 rounded-[7px] font-semibold cursor-pointer transition duration-100 ${className ? className : "hover:ring-1 ring-gry3  active:ring-3"} `}
    >
      {children}
    </button>
  );
}
