import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Header() {
  const navLinks = [
    { href: '#features', label: 'Why Us' },
    { href: '#equipment', label: 'Equipment' },
    { href: '#pricing', label: 'Pricing' },
    { href: '#faq', label: 'FAQ' },
    { href: '#ai-chat', label: 'AI Chat' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <a href="/" className="mr-8 flex items-center">
          <span className="font-headline text-lg font-bold tracking-wider">
            APEX<span className="text-primary">ASSIST</span>
          </span>
        </a>
        <nav className="hidden items-center space-x-6 text-sm font-medium md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex flex-1 items-center justify-end">
          <Link href="/demo">
            <Button>Start Your Trial</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
