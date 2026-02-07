import { Store, TrendingUp, Users, Handshake } from 'lucide-react';

export function FranchiseSection() {
    const features = [
        {
            icon: Store,
            title: 'Franchise Opportunities',
            description: 'Join our growing network of water ATM franchises across Delhi and beyond.'
        },
        {
            icon: TrendingUp,
            title: 'Proven Business Model',
            description: 'Our vending model ensures steady revenue with minimal operational overhead.'
        },
        {
            icon: Users,
            title: 'Community Impact',
            description: 'Serve your community while building a sustainable business.'
        },
        {
            icon: Handshake,
            title: 'Full Support',
            description: 'We provide complete setup assistance, training, and ongoing support.'
        }
    ];

    return (
        <section id="franchise" className="py-16 md:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                        <Store size={16} />
                        <span>Business Opportunity</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Franchise & Vending Model
                    </h2>
                    <p className="text-lg text-muted-foreground">
                        Partner with us to bring affordable clean water to your community. 
                        Our franchise and vending model is designed for success.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {features.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                            <div
                                key={index}
                                className="bg-card border border-border rounded-xl p-6 hover:shadow-medium transition-all hover:-translate-y-1"
                            >
                                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                                    <Icon className="text-primary" size={24} />
                                </div>
                                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                                <p className="text-sm text-muted-foreground">{feature.description}</p>
                            </div>
                        );
                    })}
                </div>

                <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-8 md:p-12 border border-primary/20">
                    <div className="max-w-3xl mx-auto text-center space-y-6">
                        <h3 className="text-2xl md:text-3xl font-bold">
                            Why Choose Our Franchise Model?
                        </h3>
                        <p className="text-muted-foreground">
                            Our vending model combines cutting-edge water purification technology with 
                            a proven business framework. As a franchise partner, you'll benefit from our 
                            established brand, comprehensive training, and continuous operational support. 
                            The franchise opportunity allows you to serve your community while building 
                            a profitable, sustainable business.
                        </p>
                        <div className="pt-4">
                            <button
                                onClick={() => {
                                    const element = document.getElementById('contact');
                                    if (element) element.scrollIntoView({ behavior: 'smooth' });
                                }}
                                className="inline-flex items-center justify-center px-8 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors shadow-soft"
                            >
                                Inquire About Franchise
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
