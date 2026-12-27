import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import NavbarPill from './components/NavbarPill.jsx';
import HeroBreakfastTable from './components/HeroBreakfastTable.jsx';
import { ChapterSidebar } from './components/MotionPrimitives.jsx';
import MorningMathSimulator from './components/MorningMathSimulator.jsx';
import Chart1AwarenessGap from './components/Chart1AwarenessGap.jsx';
import Chart2QualityParadox from './components/Chart2QualityParadox.jsx';
import Chart3CampusRates from './components/Chart3CampusRates.jsx';
import Chart4SkipReasons from './components/Chart4SkipReasons.jsx';
import ClosingResonanceAndMindmap, {
  PersonaTicketLab
} from './components/ClosingResonanceAndMindmap.jsx';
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
      duration: 1.05,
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
        { rootMargin: '-25% 0px -55% 0px', threshold: 0 }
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

      <NavbarPill
        activeSection={activeSection}
        onJump={handleJump}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        onOpenGallery={() => openPoster(0)}
      />

      <HeroBreakfastTable
        meta={content.meta}
        tableData={content.breakfastTable}
        onStartReading={() => handleJump('chapter-arithmetic')}
      />

      {/* 宽屏双栏杂志跨页式主版心（左4列正文 + 右8列交互图表并排，每一屏高度严格适配带鱼屏/笔记本视口） */}
      <main className="master-container space-y-11 pt-2">
        {/* 01 生存算术：左叙事 + 右 07:40 早八算术交互沙盘（单屏同览） */}
        <section
          id="chapter-arithmetic"
          className="scroll-mt-[56px] grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
        >
          <div className="lg:col-span-4">
            <ChapterSidebar chapter={content.chapters.block1} index={1} />
          </div>
          <div className="lg:col-span-8">
            <MorningMathSimulator simData={content.morningSimulator} />
          </div>
        </section>

        {/* 02 时间剥夺：第一屏（左叙事 + 右核心图一），紧接第二屏（宽屏 2x3 核心图四） */}
        <section id="chapter-time" className="scroll-mt-[56px] space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-4">
              <ChapterSidebar chapter={content.chapters.block2} index={2} />
            </div>
            <div className="lg:col-span-8">
              <Chart1AwarenessGap data={content.charts.chart1} onOpenPoster={openPoster} />
            </div>
          </div>

          <Chart4SkipReasons data={content.charts.chart4} onOpenPoster={openPoster} />
        </section>

        {/* 03 质量降级：左叙事 + 右核心图二（含周末悖论，单屏同览） */}
        <section
          id="chapter-quality"
          className="scroll-mt-[56px] grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
        >
          <div className="lg:col-span-4">
            <ChapterSidebar chapter={content.chapters.block3} index={3} />
          </div>
          <div className="lg:col-span-8">
            <Chart2QualityParadox data={content.charts.chart2} onOpenPoster={openPoster} />
          </div>
        </section>

        {/* 04 高校横评：左叙事 + 右核心图三（单屏同览） */}
        <section
          id="chapter-campus"
          className="scroll-mt-[56px] grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
        >
          <div className="lg:col-span-4">
            <ChapterSidebar chapter={content.chapters.block4} index={4} />
          </div>
          <div className="lg:col-span-8">
            <Chart3CampusRates
              data={content.charts.chart3}
              hustSurvey={content.hustSurvey}
              onOpenPoster={openPoster}
            />
          </div>
        </section>

        {/* 05 总结升华：第一屏（左叙事与结语金句 + 右晨间共鸣票根），紧接第二屏（导图 + 原版海报画廊 + 文献） */}
        <section id="chapter-deficit" className="scroll-mt-[56px] space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-5">
              <ChapterSidebar
                chapter={content.chapters.block5}
                index={5}
                pullQuote={content.chapters.block5.pullQuote}
              />
            </div>
            <div className="lg:col-span-7">
              <PersonaTicketLab />
            </div>
          </div>

          <ClosingResonanceAndMindmap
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
