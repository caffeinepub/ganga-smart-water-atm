import { Header } from './components/marketing/Header';
import { HeroSection } from './components/marketing/HeroSection';
import { PricesSection } from './components/marketing/PricesSection';
import { FranchiseSection } from './components/marketing/FranchiseSection';
import { CredibilitySection } from './components/marketing/CredibilitySection';
import { LocationContactSection } from './components/marketing/LocationContactSection';
import { Footer } from './components/marketing/Footer';

function App() {
    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
                <HeroSection />
                <PricesSection />
                <FranchiseSection />
                <CredibilitySection />
                <LocationContactSection />
            </main>
            <Footer />
        </div>
    );
}

export default App;
