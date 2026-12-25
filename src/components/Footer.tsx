export function Footer() {
  const navItems = [
    { label: 'Greeting', href: '#greeting' },
    { label: 'Appeal', href: '#appeal' },
    { label: 'Warning', href: '#warning' },
    { label: 'Quote', href: '#quote' },
  ];

  return (
    <footer className="w-full bg-surface-container-low/95 backdrop-blur-sm border-t border-outline-variant/30 py-4 sm:py-5 mt-auto relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-3">
        <div className="text-base sm:text-lg font-bold text-primary whitespace-nowrap">
          Warm Embrace
        </div>
        <p className="text-xs text-on-surface-variant text-center">
          Made with warmth and gentle sunshine for you.
        </p>
        <nav
          aria-label="Card sections"
          className="flex items-center gap-4 text-xs text-on-surface-variant"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-primary transition-colors duration-150 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
