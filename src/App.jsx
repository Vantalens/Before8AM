import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import NavbarPill from './components/NavbarPill.jsx';
import HeroBreakfastTable from './components/HeroBreakfastTable.jsx';
import { ChapterNarrative } from './components/MotionPrimitives.jsx';
import MorningMathSimulator from './components/MorningMathSimulator.jsx';
import Chart1AwarenessGap from './components/Chart1AwarenessGap.jsx';
import Chart2QualityParadox from './components/Chart2QualityParadox.jsx';
import Chart3CampusRates from './components/Chart3CampusRates.jsx';
import Chart4SkipReasons from './components/Chart4SkipReasons.jsx';
import ClosingResonanceAndMindmap from './components/ClosingResonanceAndMindmap.jsx';
import OriginalPostersModal from './components/OriginalPostersModal.jsx';

const SECTION_IDS = [
  'hero-table',
  'chapter-arithmetic',
  'chapter-time',
  'chapter-quality',
  'chapter-campus',
  'chapter-deficit'
];

export default function App() {
  const content = window.STORY_CONTENT;
  const [theme, setTheme] = useState('light');
  const [activeSection, setActiveSection] = useState('hero-table');
  const [modalState, setModalState] = useState({ open: false, index: 0 });
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
    lenisRef.current = lenis;

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const observers = [];
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: '-28% 0px -55% 0px', threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const handleJump = (id) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      // Lenis 自动读取目标元素的 CSS scroll-margin-top，无需额外叠加负 offset
      lenisRef.current.scrollTo(target, { offset: 0 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openPoster = (index = 0) => {
    setModalState({ open: true, index });
  };

  if (!content) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8 text-center">
        正在加载《早餐观察情报》数据配置…
      </div>
    );
  }

  const posters = [
    {
      title: content.charts.chart1.title,
      shortTitle: '知晓危害却吃不上',
      img: content.charts.chart1.posterImg
    },
    {
      title: content.charts.chart2.title,
      shortTitle: '吃了≠吃好早餐',
      img: content.charts.chart2.posterImg
    },
    {
      title: content.charts.chart3.title,
      shortTitle: '每日早餐学生不足六成',
      img: content.charts.chart3.posterImg
    },
    {
      title: content.charts.chart4.title,
      shortTitle: '不是不想吃，是来不及',
      img: content.charts.chart4.posterImg
    }
  ];

  return (
    <div className="min-h-screen relative selection:bg-amber-300 selection:text-stone-950">
      <div className="paper-grain" />

      {/* 顶部吸顶毛玻璃导航栏（不遮挡正文与餐桌任何卡片） */}
      <NavbarPill
        activeSection={activeSection}
        onJump={handleJump}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        onOpenGallery={() => openPoster(0)}
      />

      {/* 00 首屏：紧凑报头 + 左右齐平导语区 + 4x2 等高互动早餐桌 */}
      <HeroBreakfastTable
        meta={content.meta}
        tableData={content.breakfastTable}
        onStartReading={() => handleJump('chapter-arithmetic')}
      />

      {/* 统一 master-container 栅格的章节与图表流（紧凑连贯的板块间距，匹配 55px 顶部导航留白） */}
      <main className="master-container space-y-8 sm:space-y-10">
        <section id="chapter-arithmetic" className="scroll-mt-[64px]">
          <ChapterNarrative chapter={content.chapters.block1} index={1} />
          <MorningMathSimulator simData={content.morningSimulator} />
        </section>

        <section id="chapter-time" className="scroll-mt-[64px]">
          <ChapterNarrative chapter={content.chapters.block2} index={2} />
          <Chart1AwarenessGap data={content.charts.chart1} onOpenPoster={openPoster} />
          <Chart4SkipReasons data={content.charts.chart4} onOpenPoster={openPoster} />
        </section>

        <section id="chapter-quality" className="scroll-mt-[64px]">
          <ChapterNarrative chapter={content.chapters.block3} index={3} />
          <Chart2QualityParadox data={content.charts.chart2} onOpenPoster={openPoster} />
        </section>

        <section id="chapter-campus" className="scroll-mt-[64px]">
          <ChapterNarrative chapter={content.chapters.block4} index={4} />
          <Chart3CampusRates
            data={content.charts.chart3}
            hustSurvey={content.hustSurvey}
            onOpenPoster={openPoster}
          />
        </section>

        <section id="chapter-deficit" className="scroll-mt-[64px]">
          <ChapterNarrative chapter={content.chapters.block5} index={5} />
          <ClosingResonanceAndMindmap
            pullQuote={content.chapters.block5.pullQuote}
            mindMap={content.mindMap}
            references={content.references}
            posters={posters}
            meta={content.meta}
            onJump={handleJump}
            onOpenPoster={openPoster}
          />
        </section>
      </main>

      <OriginalPostersModal
        isOpen={modalState.open}
        initialIndex={modalState.index}
        posters={posters}
        onClose={() => setModalState((s) => ({ ...s, open: false }))}
      />
    </div>
  );
}
