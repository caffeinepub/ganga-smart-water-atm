import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setMobileMenuOpen(false);
        }
    };

    const navItems = [
        { label: 'Home', id: 'hero' },
        { label: 'Pricing', id: 'pricing' },
        { label: 'Franchise', id: 'franchise' },
        { label: 'About', id: 'credibility' },
        { label: 'Contact', id: 'contact' }
    ];

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    {/* Logo and Brand */}
                    <button
                        onClick={() => scrollToSection('hero')}
                        className="flex items-center gap-3 hover:opacity-80 transition-opacity"
                    >
                        <img
                            src="/assets/generated/ganga-smart-water-logo.dim_512x512.png"
                            alt="Ganga Smart Water ATM"
                            className="h-10 w-10 object-contain"
                        />
                        <div className="flex flex-col items-start">
                            <span className="font-bold text-lg leading-tight text-primary">
                                Ganga Smart Water ATM
                            </span>
                            <span className="text-xs text-muted-foreground hidden sm:block">
                                Sangwan Global Traders
                            </span>
                        </div>
                    </button>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-6">
                        {navItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => scrollToSection(item.id)}
                                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
                            >
                                {item.label}
                            </button>
                        ))}
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden p-2 text-foreground hover:text-primary transition-colors"
                        aria-label="Toggle menu"
                    >
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {mobileMenuOpen && (
                    <nav className="md:hidden py-4 border-t animate-fade-in">
                        <div className="flex flex-col gap-3">
                            {navItems.map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => scrollToSection(item.id)}
                                    className="text-left px-4 py-2 text-sm font-medium text-foreground/80 hover:text-primary hover:bg-accent/50 rounded-md transition-colors"
                                >
                                    {item.label}
                                </button>
                            ))}
                        </div>
                    </nav>
                )}
            </div>
        </header>
    );
}
