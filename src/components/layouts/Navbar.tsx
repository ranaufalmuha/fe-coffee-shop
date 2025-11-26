import { ActionButton } from "../ui/ActionButton";

export default function Navbar() {
  return (
    <header className="w-full max-w-6xl mx-auto flex items-center justify-between py-3 px-8">
      <nav className="flex items-center gap-8">
        <div className="h-12 aspect-square bg-accent-1 rounded-full"></div>
        <ol className="flex items-center gap-4">
          <li>Home</li>
          <li>Menu</li>
          <li>Location</li>
          <li>Contact</li>
        </ol>
      </nav>
      <ActionButton text="Reserve Room" href="/" />
    </header>
  );
}
