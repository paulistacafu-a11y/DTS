import { CompanyHero } from "@/components/CompanyHero";
import { ServicesGrid } from "@/components/ServicesGrid";
import { ContactCTA } from "@/components/ContactCTA";

const Index = () => {
  return (
    <main className="min-h-screen">
      <CompanyHero />
      <ServicesGrid />
      <ContactCTA />
    </main>
  );
};

export default Index;
