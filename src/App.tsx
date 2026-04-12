import React, {useState, useEffect} from "react";
import {
  Main,
  Timeline,
  Expertise,
  Project,
  Files,
  Contact,
  Navigation,
  Footer,
} from "./components";
import FadeIn from './components/FadeIn';
import { TranslationProvider, useTranslation } from "./i18n/TranslationProvider";
import { useSmoothScroll } from "./hooks/useSmoothScroll";
import { scrollToTarget } from "./lib/scroll";
import './index.scss';

function AppContent() {
    const { direction, locale } = useTranslation();
    const [mode, setMode] = useState<string>('dark');

    useSmoothScroll();

    const handleModeChange = () => {
        if (mode === 'dark') {
            setMode('light');
        } else {
            setMode('dark');
        }
    }

    useEffect(() => {
        scrollToTarget(0, 0);
      }, []);

    return (
    <div className={`main-container ${mode === 'dark' ? 'dark-mode' : 'light-mode'} ${direction === 'rtl' ? 'rtl-mode' : 'ltr-mode'}`} dir={direction} lang={locale}>
        <Navigation parentToChild={{mode}} modeChange={handleModeChange}/>
        <FadeIn transitionDuration={700}>
            <Main/>
            <Expertise/>
            <Timeline/>
            <Project/>
            <Files/>
            <Contact/>
        </FadeIn>
        <Footer />
    </div>
    );
}

function App() {
  return (
    <TranslationProvider>
      <AppContent />
    </TranslationProvider>
  );
}

export default App;
