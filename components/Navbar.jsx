export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-4 bg-dev-dark border-b-2 border-dev-green/30 shadow-neon-glow sticky top-0 z-50">
      <h1 className="font-bold text-xl neon-text-green">Portfolio Maker</h1>
      <div className="space-x-6">
        <a href="/developer" className="text-dev-text hover:text-dev-green transition-colors duration-300 hover:shadow-neon-green">Developer</a>
        <a href="/placement" className="text-dev-text hover:text-dev-blue transition-colors duration-300 hover:shadow-neon-blue">Placement</a>
        <a href="/research" className="text-dev-text hover:text-dev-green transition-colors duration-300 hover:shadow-neon-green">Research</a>
      </div>
    </nav>
  );
}