export default function Navbar({ title = "DevUp!" }) {
  return (
    <nav className="w-full py-4 text-center text-3xl font-bold tracking-tight">
      {title}
    </nav>
  );
}
