import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Sun, Moon, GalleryHorizontalEnd, Utensils } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'hero-table', label: '早餐桌' },
  { id: 'chapter-arithmetic', label: '01 算术' },
  { id: 'chapter-time', label: '02 时间' },
  { id: 'chapter-quality', label: '03 质量' },
  { id: 'chapter-campus', label: '04 高校' },
  { id: 'chapter-deficit', label: '05 升华' }
];

export default function NavbarPill({ activeSection, onJump, theme, onToggleTheme, onOpenGallery }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001
  });

  return (
    <>
      {/* 顶部实时阅读进度光条 */}
      <motion.div
        style={{
          scaleX,
          transformOrigin: '0%',
          background: 'linear-gradient(90deg, var(--accent-red), var(--accent-amber), var(--accent-blue))'
        }}
        className="fixed top-0 left-0 right-0 h-1 z-50"
      />

      {/* 悬浮磨砂胶囊导航栏 */}
      <div className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-45 w-[95vw] max-w-fit pointer-events-none">
        <motion.nav
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-auto flex items-center gap-1 sm:gap-1.5 px-2.5 py-2 rounded-full backdrop-blur-xl shadow-2xl overflow-x-auto max-w-full"
          style={{
            backgroundColor: 'var(--bg-glass)',
            border: '1px solid var(--border-strong)'
          }}
        >
          <div className="hidden md:flex items-center gap-1.5 pl-2 pr-2.5 border-r" style={{ borderColor: 'var(--border-ink)' }}>
            <Utensils className="w-3.5 h-3.5" style={{ color: 'var(--accent-red)' }} />
            <span className="font-editorial text-xs font-bold tracking-wider whitespace-nowrap">
              早餐观察
            </span>
          </div>

          <div className="flex items-center gap-0.5 sm:gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onJump(item.id)}
                  className="relative px-2.5 sm:px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors"
                  style={{
                    color: isActive ? '#fff' : 'var(--ink-secondary)'
                  }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeSectionCapsule"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full -z-10"
                      style={{ backgroundColor: 'var(--accent-red)' }}
                    />
                  )}
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="h-4 w-px mx-1" style={{ backgroundColor: 'var(--border-ink)' }} />

          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            onClick={onOpenGallery}
            title="查看小组 4 张原版手绘海报"
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold whitespace-nowrap cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--ink-primary)'
            }}
          >
            <GalleryHorizontalEnd className="w-3.5 h-3.5" style={{ color: 'var(--accent-amber)' }} />
            <span className="hidden sm:inline">原版海报</span>
          </motion.button>

          <motion.button
            whileHover={{ rotate: 18, scale: 1.08 }}
            whileTap={{ scale: 0.9 }}
            onClick={onToggleTheme}
            aria-label="切换日夜主题"
            title={theme === 'light' ? '切换深夜校园模式' : '切换清晨纸张模式'}
            className="p-2 rounded-full cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--ink-primary)'
            }}
          >
            {theme === 'light' ? (
              <Moon className="w-3.5 h-3.5" />
            ) : (
              <Sun className="w-3.5 h-3.5" style={{ color: 'var(--accent-amber)' }} />
            )}
          </motion.button>
        </motion.nav>
      </div>
    </>
  );
}
