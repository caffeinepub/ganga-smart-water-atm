import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export function LocationContactSection() {
    return (
        <section id="contact" className="py-16 md:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                        <MapPin size={16} />
                        <span>Get In Touch</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Location & Contact
                    </h2>
                    <p className="text-lg text-muted-foreground">
                        Visit us or reach out for any inquiries about our services or franchise opportunities
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {/* Location Card */}
                    <div className="bg-gradient-to-br from-primary/5 to-accent/5 border-2 border-primary/20 rounded-2xl p-8 shadow-soft">
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                                    <MapPin className="text-primary" size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-xl mb-2">Our Location</h3>
                                    <p className="text-lg text-foreground font-medium">
                                        Mukherjee Nagar, Delhi
                                    </p>
                                    <p className="text-sm text-muted-foreground mt-1">
                                        Managed by Sangwan Global Traders
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                                    <Clock className="text-primary" size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-2">Operating Hours</h3>
                                    <p className="text-muted-foreground">
                                        Available 24/7 for water dispensing
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Card */}
                    <div className="bg-card border-2 border-border rounded-2xl p-8 shadow-soft">
                        <div className="space-y-6">
                            <div>
                                <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                                    <Phone className="text-primary" size={24} />
                                    Contact Numbers
                                </h3>
                                <div className="space-y-3">
                                    <a
                                        href="tel:9518231147"
                                        className="flex items-center gap-3 p-4 rounded-lg bg-primary/5 hover:bg-primary/10 transition-colors group"
                                    >
                                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                            <Phone className="text-primary" size={18} />
                                        </div>
                                        <div>
                                            <div className="text-sm text-muted-foreground">Primary Contact</div>
                                            <div className="text-lg font-semibold text-primary">9518231147</div>
                                        </div>
                                    </a>

                                    <a
                                        href="tel:8685998181"
                                        className="flex items-center gap-3 p-4 rounded-lg bg-primary/5 hover:bg-primary/10 transition-colors group"
                                    >
                                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                            <Phone className="text-primary" size={18} />
                                        </div>
                                        <div>
                                            <div className="text-sm text-muted-foreground">Alternate Contact</div>
                                            <div className="text-lg font-semibold text-primary">8685998181</div>
                                        </div>
                                    </a>
                                </div>
                            </div>

                            <div className="pt-4 border-t border-border">
                                <p className="text-sm text-muted-foreground text-center">
                                    Call us for franchise inquiries, service questions, or general information
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
