import { useState } from 'react';
import { JobOpening } from './data/recruitmentData';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { OpenRolesSection } from './components/OpenRolesSection';
import { PartnerInquirySection } from './components/PartnerInquirySection';
import { PostulationModal } from './components/PostulationModal';
import { ProcessSection } from './components/ProcessSection';
import { PromotionSection } from './components/PromotionSection';
import { ProofSection } from './components/ProofSection';

export default function App() {
  const [postulationOpen, setPostulationOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState<JobOpening | null>(null);
  const [submittedRoleIds, setSubmittedRoleIds] = useState<string[]>([]);
  const [promoPreselected, setPromoPreselected] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleClaimPromotion = () => {
    setPromoPreselected(true);
    scrollToSection('contact');
  };

  const handleOpenPostulation = (role: JobOpening | null) => {
    setSelectedRole(role);
    setPostulationOpen(true);
  };

  const handleRoleSubmitted = (roleId: string) => {
    setSubmittedRoleIds((prev) => (prev.includes(roleId) ? prev : [...prev, roleId]));
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar onStartHiring={() => scrollToSection('contact')} />

      <main className="flex-1">
        <HeroSection
          onScheduleClick={() => scrollToSection('contact')}
          onBrowseRolesClick={() => scrollToSection('open-roles')}
        />
        <ProcessSection />
        <ProofSection />
        <PromotionSection onClaimPromotion={handleClaimPromotion} />
        <OpenRolesSection
          onSelectRoleToApply={handleOpenPostulation}
          submittedRoleIds={submittedRoleIds}
        />
        <PartnerInquirySection promoPreselected={promoPreselected} />
      </main>

      <Footer />

      <PostulationModal
        isOpen={postulationOpen}
        selectedRole={selectedRole}
        onClose={() => setPostulationOpen(false)}
        onSubmitted={handleRoleSubmitted}
      />
    </div>
  );
}
