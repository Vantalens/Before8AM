import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Sun, Moon, GalleryHorizontalEnd, Utensils } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'hero-table', label: '互动餐桌' },
  { id: 'chapter-arithmetic', label: '01 生存算术' },
  { id: 'chapter-time', label: '02 时间剥夺' },
  { id: 'chapter-quality', label: '03 质量降级' },
  { id: 'chapter-campus', label: '04 高校横评' },
  { id: 'chapter-deficit', label: '05 时间赤字' }
];

/**
 * 顶部吸顶毛玻璃编辑部导航栏（彻底消除底部悬浮遮挡问题，保持全屏视野通透）
 */
export default function NavbarPill({ activeSection, onJump, theme, onToggleTheme, onOpenGallery }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001
  });

  return (
    <div className="sticky top-0 z-45 w-full backdrop-blur-xl border-b transition-colors"
      style={{
        backgroundColor: 'var(--bg-glass)',
        borderColor: 'var(--border-ink)'
      }}
    >
      {/* 顶部实时阅读进度细线 */}
      <motion.div
        style={{
          scaleX,
          transformOrigin: '0%',
          background: 'linear-gradient(90deg, var(--accent-red), var(--accent-amber), var(--accent-blue))'
        }}
        className="h-[2.5px] w-full"
      />

      <div className="master-container h-11 flex items-center justify-between gap-3">
        {/* 左侧刊名标识 */}
        <button
          type="button"
          onClick={() => onJump('hero-table')}
          className="flex items-center gap-2 shrink-0 cursor-pointer"
        >
          <span
            className="w-6 h-6 rounded-md flex items-center justify-center"
            style={{ backgroundColor: 'var(--accent-red)', color: '#fff' }}
          >
            <Utensils className="w-3.5 h-3.5" />
          </span>
          <span className="font-editorial text-sm font-black tracking-wider hidden sm:inline">
            早餐观察情报
          </span>
        </button>

        {/* 中部章节胶囊流（移动端支持横向轻滑） */}
        <nav className="flex items-center gap-0.5 sm:gap-1 overflow-x-auto no-scrollbar py-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onJump(item.id)}
                className="relative px-2.5 sm:px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors"
                style={{
                  color: isActive ? '#fff' : 'var(--ink-secondary)'
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeSectionCapsule"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full -z-10"
                    style={{ backgroundColor: 'var(--accent-red)' }}
                  />
                )}
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* 右侧原版海报画廊与主题切换 */}
        <div className="flex items-center gap-1.5 shrink-0">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={onOpenGallery}
            title="查看小组 4 张原版手绘海报"
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap cursor-pointer border"
            style={{
              backgroundColor: 'var(--bg-card)',
              color: 'var(--ink-primary)',
              borderColor: 'var(--border-strong)'
            }}
          >
            <GalleryHorizontalEnd className="w-3.5 h-3.5" style={{ color: 'var(--accent-red)' }} />
            <span className="hidden md:inline">原版手绘海报</span>
            <span className="md:hidden">海报</span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ rotate: 15, scale: 1.06 }}
            whileTap={{ scale: 0.92 }}
            onClick={onToggleTheme}
            aria-label="切换日夜主题"
            title={theme === 'light' ? '切换深夜校园模式' : '切换清晨纸张模式'}
            className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer border"
            style={{
              backgroundColor: 'var(--bg-card)',
              color: 'var(--ink-primary)',
              borderColor: 'var(--border-ink)'
            }}
          >
            {theme === 'light' ? (
              <Moon className="w-3.5 h-3.5" />
            ) : (
              <Sun className="w-3.5 h-3.5" style={{ color: 'var(--accent-amber)' }} />
            )}
          </motion.button>
        </div>
      </div>
    </div>
  );
}
