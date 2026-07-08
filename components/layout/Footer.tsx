import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="mt-auto border-t border-surface-raised bg-bg py-8">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 md:flex-row md:px-8">
        <div className="flex flex-col items-center gap-2 md:items-start">
          <span className="font-display text-xl font-bold text-text">
            THE INDEX
          </span>
          <p className="text-sm text-text-muted">
            The definitive worldwide music momentum chart.
          </p>
        </div>
        
        <nav className="flex flex-wrap items-center justify-center gap-6">
          {["Terms", "Privacy", "Contact", "API"].map((item) => (
            <Link
              key={item}
              href="#"
              className="text-sm text-text-muted transition-colors hover:text-text"
            >
              {item}
            </Link>
          ))}
        </nav>
        
        <div className="text-sm text-text-muted">
          &copy; {currentYear} The Index. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
