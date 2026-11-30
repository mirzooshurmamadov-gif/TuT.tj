import { useEffect, useState } from 'react';
import type { Faculty, Language, NewsArticle } from './types/university';
import { TRANSLATIONS } from './i18n/translations';
import { Navbar } from './components/Navbar';
import { SearchModal } from './components/SearchModal';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { FacultiesSection } from './components/FacultiesSection';
import { EducationAndResearchSection } from './components/EducationAndResearchSection';
import { AdmissionsSection } from './components/AdmissionsSection';
import { StudentLifeSection } from './components/StudentLifeSection';
import { NewsSection } from './components/NewsSection';
import { GallerySection } from './components/GallerySection';
import { ContactsSection } from './components/ContactsSection';
import { Footer } from './components/Footer';

export default function App() {
  const [lang, setLang] = useState<Language>('ru');
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedFaculty, setSelectedFaculty] = useState<Faculty | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [admissionModalOpen, setAdmissionModalOpen] = useState(false);
  const [preselectedFacultyId, setPreselectedFacultyId] = useState<string>('');

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang === 'tj' ? 'tg' : lang;
    document.title = t.meta.pageTitle;
  }, [lang, t.meta.pageTitle]);

  const handleOpenAdmission = (facultyId?: string) => {
    if (facultyId) {
      setPreselectedFacultyId(facultyId);
    }
    setAdmissionModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar
        lang={lang}
        onChangeLang={setLang}
        t={t}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="flex-1">
        <HeroSection t={t} onApplyClick={() => handleOpenAdmission()} />

        <AboutSection t={t} />

        <FacultiesSection
          lang={lang}
          t={t}
          selectedFaculty={selectedFaculty}
          onSelectFaculty={setSelectedFaculty}
          onApplyToFaculty={(id) => handleOpenAdmission(id)}
        />

        <EducationAndResearchSection t={t} />

        <AdmissionsSection
          lang={lang}
          t={t}
          modalOpen={admissionModalOpen}
          preselectedFacultyId={preselectedFacultyId}
          onOpenModal={handleOpenAdmission}
          onCloseModal={() => setAdmissionModalOpen(false)}
        />

        <StudentLifeSection t={t} />

        <NewsSection
          lang={lang}
          t={t}
          selectedArticle={selectedArticle}
          onSelectArticle={setSelectedArticle}
        />

        <GallerySection lang={lang} t={t} />

        <ContactsSection t={t} />
      </main>

      <Footer
        lang={lang}
        t={t}
        onSelectFaculty={(fac) => setSelectedFaculty(fac)}
        onOpenApply={() => handleOpenAdmission()}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        lang={lang}
        t={t}
        onSelectFaculty={(fac) => setSelectedFaculty(fac)}
        onSelectArticle={(article) => setSelectedArticle(article)}
      />
    </div>
  );
}
