import { Heart } from 'lucide-react';

export function Footer() {
    return (
        <footer className="border-t bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span>© 2026. Built with</span>
                        <Heart className="text-primary fill-primary" size={14} />
                        <span>using</span>
                        <a
                            href="https://caffeine.ai"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary hover:underline font-medium"
                        >
                            caffeine.ai
                        </a>
                    </div>

                    <div className="flex items-center gap-6 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-primary" />
                            <span>Ganga Smart Water ATM</span>
                        </div>
                        <div className="hidden sm:block">|</div>
                        <span className="hidden sm:inline">Sangwan Global Traders</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
