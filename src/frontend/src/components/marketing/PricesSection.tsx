import { Droplet, Check } from 'lucide-react';

export function PricesSection() {
    const pricingTiers = [
        {
            amount: 'Rs 1',
            volume: '1 L',
            description: 'Perfect for a quick drink',
            popular: false
        },
        {
            amount: 'Rs 5',
            volume: '10 L',
            description: 'Ideal for daily household use',
            popular: true
        },
        {
            amount: 'Rs 10',
            volume: '20 L',
            description: 'Best value for families',
            popular: false
        }
    ];

    return (
        <section id="pricing" className="py-16 md:py-24 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                        <Droplet size={16} />
                        <span>Transparent Pricing</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Water Dispensing Prices
                    </h2>
                    <p className="text-lg text-muted-foreground">
                        Affordable, clean drinking water for everyone. No hidden charges.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                    {pricingTiers.map((tier, index) => (
                        <div
                            key={index}
                            className={`relative rounded-xl p-8 transition-all hover:scale-105 ${
                                tier.popular
                                    ? 'bg-primary text-primary-foreground shadow-medium border-2 border-primary'
                                    : 'bg-card border-2 border-border shadow-soft'
                            }`}
                        >
                            {tier.popular && (
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-accent text-accent-foreground text-xs font-bold">
                                    MOST POPULAR
                                </div>
                            )}
                            
                            <div className="text-center space-y-4">
                                <div className="space-y-2">
                                    <div className={`text-5xl font-bold ${tier.popular ? 'text-primary-foreground' : 'text-primary'}`}>
                                        {tier.amount}
                                    </div>
                                    <div className="text-3xl font-semibold">
                                        = {tier.volume}
                                    </div>
                                </div>
                                
                                <p className={`text-sm ${tier.popular ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                                    {tier.description}
                                </p>

                                <div className="pt-4 space-y-2">
                                    <div className="flex items-center justify-center gap-2 text-sm">
                                        <Check size={16} className={tier.popular ? 'text-primary-foreground' : 'text-primary'} />
                                        <span>Pure & Clean</span>
                                    </div>
                                    <div className="flex items-center justify-center gap-2 text-sm">
                                        <Check size={16} className={tier.popular ? 'text-primary-foreground' : 'text-primary'} />
                                        <span>Instant Dispensing</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <p className="text-sm text-muted-foreground">
                        All prices are fixed and transparent. No additional charges.
                    </p>
                </div>
            </div>
        </section>
    );
}
