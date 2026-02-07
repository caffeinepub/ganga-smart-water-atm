import { Award, Shield, CheckCircle2, FileCheck } from 'lucide-react';

export function CredibilitySection() {
    return (
        <section id="credibility" className="py-16 md:py-24 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                        <Shield size={16} />
                        <span>Trusted & Certified</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Credibility & Compliance
                    </h2>
                    <p className="text-lg text-muted-foreground">
                        Operating with full legal compliance and community support
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {/* MCD Trade Licence */}
                    <div className="bg-card border-2 border-primary/20 rounded-xl p-8 shadow-soft hover:shadow-medium transition-all">
                        <div className="flex items-start gap-4">
                            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                                <FileCheck className="text-primary" size={28} />
                            </div>
                            <div className="space-y-2">
                                <h3 className="text-xl font-bold">MCD Trade Licence</h3>
                                <p className="text-muted-foreground">
                                    Fully licensed by the Municipal Corporation of Delhi (MCD), 
                                    ensuring all operations meet regulatory standards and safety requirements.
                                </p>
                                <div className="flex items-center gap-2 text-sm text-primary font-medium pt-2">
                                    <CheckCircle2 size={16} />
                                    <span>Verified & Compliant</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Community Support */}
                    <div className="bg-card border-2 border-primary/20 rounded-xl p-8 shadow-soft hover:shadow-medium transition-all">
                        <div className="flex items-start gap-4">
                            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                                <Award className="text-primary" size={28} />
                            </div>
                            <div className="space-y-2">
                                <h3 className="text-xl font-bold">Community Supported</h3>
                                <p className="text-muted-foreground">
                                    Supported by local MLA <span className="font-semibold text-foreground">Surya Prakash Khatri</span>, 
                                    demonstrating our commitment to serving the community with quality water access.
                                </p>
                                <div className="flex items-center gap-2 text-sm text-primary font-medium pt-2">
                                    <CheckCircle2 size={16} />
                                    <span>Locally Endorsed</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-12 text-center">
                    <div className="inline-flex items-center gap-8 px-8 py-4 rounded-xl bg-primary/5 border border-primary/20">
                        <div className="flex items-center gap-2 text-sm">
                            <div className="w-2 h-2 rounded-full bg-primary" />
                            <span className="font-medium">Licensed Operation</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                            <div className="w-2 h-2 rounded-full bg-primary" />
                            <span className="font-medium">Quality Assured</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                            <div className="w-2 h-2 rounded-full bg-primary" />
                            <span className="font-medium">Community Focused</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
