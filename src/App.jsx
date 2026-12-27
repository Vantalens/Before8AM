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

  // 初始化 Lenis 丝滑惯性滚动
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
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

  // 同步日夜主题属性
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // 监听视口当前章节以驱动底部悬浮导航胶囊流体高亮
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
        { rootMargin: '-32% 0px -52% 0px', threshold: 0 }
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
      lenisRef.current.scrollTo(target, { offset: -24 });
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
        正在加载《早餐观察情报》数据配置（请确保 public/data/story-content.js 存在）…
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
      {/* 新闻纸细腻噪点肌理层 */}
      <div className="paper-grain" />

      {/* 顶部进度条 + 底部磨砂胶囊导航 */}
      <NavbarPill
        activeSection={activeSection}
        onJump={handleJump}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        onOpenGallery={() => openPoster(0)}
      />

      {/* 00 首屏：报头 + 巨幅标题 +「戳一戳」互动早餐桌 */}
      <HeroBreakfastTable
        meta={content.meta}
        tableData={content.breakfastTable}
        onStartReading={() => handleJump('chapter-arithmetic')}
      />

      {/* 主体叙事与交互图表流 */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 sm:space-y-32">
        {/* CHAPTER 01：个体的早晨 —— 7:40 早八生存算术 */}
        <section id="chapter-arithmetic" className="scroll-mt-10">
          <ChapterNarrative chapter={content.chapters.block1} index={1} />
          <MorningMathSimulator simData={content.morningSimulator} />
        </section>

        {/* CHAPTER 02：第一重剥夺 —— 被挤出局的时间（核心图一 + 核心图四） */}
        <section id="chapter-time" className="scroll-mt-10">
          <ChapterNarrative chapter={content.chapters.block2} index={2} />
          <Chart1AwarenessGap data={content.charts.chart1} onOpenPoster={openPoster} />
          <Chart4SkipReasons data={content.charts.chart4} onOpenPoster={openPoster} />
        </section>

        {/* CHAPTER 03：第二重剥夺 —— 被降级的质量与周末悖论（核心图二） */}
        <section id="chapter-quality" className="scroll-mt-10">
          <ChapterNarrative chapter={content.chapters.block3} index={3} />
          <Chart2QualityParadox data={content.charts.chart2} onOpenPoster={openPoster} />
        </section>

        {/* CHAPTER 04：回归高校与华科 —— 解剖时间贫困的麻雀（核心图三 + 华科问卷可配置舱） */}
        <section id="chapter-campus" className="scroll-mt-10">
          <ChapterNarrative chapter={content.chapters.block4} index={4} />
          <Chart3CampusRates
            data={content.charts.chart3}
            hustSurvey={content.hustSurvey}
            onOpenPoster={openPoster}
          />
        </section>

        {/* CHAPTER 05：总结升华 —— 从健康赤字到时间赤字 + 共鸣票根 + 导图 + 文献 */}
        <section id="chapter-deficit" className="scroll-mt-10">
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

      {/* 原版《早餐观察情报》4 张手绘海报高清灯箱 */}
      <OriginalPostersModal
        isOpen={modalState.open}
        initialIndex={modalState.index}
        posters={posters}
        onClose={() => setModalState((s) => ({ ...s, open: false }))}
      />
    </div>
  );
}
