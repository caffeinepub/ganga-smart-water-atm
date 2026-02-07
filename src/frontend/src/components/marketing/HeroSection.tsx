import { Droplets, Phone } from 'lucide-react';

export function HeroSection() {
    const scrollToContact = () => {
        const element = document.getElementById('contact');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section id="hero" className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-background">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Content */}
                    <div className="space-y-6 animate-fade-in">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
                            <Droplets size={16} />
                            <span>Pure & Affordable Water</span>
                        </div>
                        
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                            Ganga Smart Water ATM
                        </h1>
                        
                        <p className="text-xl text-muted-foreground max-w-xl">
                            Assured clean drinking water dispensing at affordable rates. 
                            Managed by Sangwan Global Traders, serving the community with quality and trust.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <button
                                onClick={scrollToContact}
                                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors shadow-soft"
                            >
                                <Phone size={18} />
                                Contact Us
                            </button>
                            <button
                                onClick={() => {
                                    const element = document.getElementById('pricing');
                                    if (element) element.scrollIntoView({ behavior: 'smooth' });
                                }}
                                className="inline-flex items-center justify-center px-6 py-3 rounded-lg border-2 border-primary text-primary font-medium hover:bg-primary/5 transition-colors"
                            >
                                View Pricing
                            </button>
                        </div>

                        <div className="pt-6 flex items-center gap-6 text-sm text-muted-foreground">
                            <div className="flex items-center gap-2">
                                <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                                <span>MCD Licensed</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                                <span>Community Supported</span>
                            </div>
                        </div>
                    </div>

                    {/* Hero Image */}
                    <div className="relative animate-fade-in">
                        <div className="relative rounded-2xl overflow-hidden shadow-medium">
                            <img
                                src="/assets/generated/ganga-smart-water-hero.dim_1600x900.png"
                                alt="Ganga Smart Water ATM Machine"
                                className="w-full h-auto object-cover"
                            />
                        </div>
                        {/* Decorative elements */}
                        <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/20 rounded-full blur-3xl" />
                        <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-accent/20 rounded-full blur-3xl" />
                    </div>
                </div>
            </div>
        </section>
    );
}
