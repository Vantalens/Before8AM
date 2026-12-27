import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Clock,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Plus,
  Check,
  ChevronDown,
  Flame
} from 'lucide-react';
import BreakfastIllustration from './BreakfastIllustrations.jsx';

/**
 * 单个具备鼠标 3D 磁吸倾斜与弹簧点击反馈的早餐餐盘卡片
 */
function DishCard({ item, isSelected, isFocused, onPoke, categoryLabels }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 12, y: px * 12 });
  };

  return (
    <motion.button
      type="button"
      onClick={() => onPoke(item)}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      whileTap={{ scale: 0.93 }}
      animate={{
        rotateX: tilt.x,
        rotateY: tilt.y,
        y: isSelected ? -5 : 0
      }}
      transition={{ type: 'spring', stiffness: 320, damping: 22 }}
      style={{
        transformStyle: 'preserve-3d',
        backgroundColor: isSelected ? 'var(--bg-elevated)' : 'var(--bg-card)',
        borderColor: isFocused
          ? 'var(--accent-red)'
          : isSelected
          ? 'var(--accent-amber)'
          : 'var(--border-ink)'
      }}
      className="group relative flex flex-col items-center p-3.5 sm:p-4 rounded-2xl border-2 text-left cursor-pointer transition-shadow hover:shadow-xl"
    >
      {/* 右上角加入餐盘状态角标 */}
      <span
        className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-transform group-hover:scale-110"
        style={{
          backgroundColor: isSelected ? 'var(--accent-red)' : 'var(--bg-elevated)',
          color: isSelected ? '#fff' : 'var(--ink-secondary)',
          border: '1px solid var(--border-ink)'
        }}
      >
        {isSelected ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
      </span>

      {/* 左上角耗时胶囊 */}
      <span
        className="self-start inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold tabular-nums"
        style={{
          backgroundColor: 'var(--bg-paper)',
          color: 'var(--ink-muted)'
        }}
      >
        <Clock className="w-2.5 h-2.5" />
        {item.timeCost}
      </span>

      {/* 手绘矢量食物主体 */}
      <motion.div
        animate={isFocused ? { scale: [1, 1.12, 1.05], rotate: [0, -3, 2, 0] } : { scale: 1 }}
        transition={{ duration: 0.45 }}
        className="my-1 sm:my-2"
      >
        <BreakfastIllustration id={item.id} className="w-20 h-20 sm:w-24 sm:h-24 drop-shadow-sm" />
      </motion.div>

      <div className="w-full text-center">
        <div className="font-editorial font-bold text-sm sm:text-base tracking-tight">
          {item.name}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-1 mt-1.5">
          {item.categories.map((cat) => (
            <span
              key={cat}
              className="px-1.5 py-0.5 rounded text-[10px] font-bold"
              style={{
                backgroundColor: `${categoryLabels[cat]?.color}18`,
                color: categoryLabels[cat]?.color
              }}
            >
              {categoryLabels[cat]?.name}
            </span>
          ))}
        </div>
      </div>
    </motion.button>
  );
}

export default function HeroBreakfastTable({ meta, tableData, onStartReading }) {
  const items = tableData.items;
  const categoryLabels = tableData.categoryLabels;

  // 默认激活第一项（武汉热干面）并放入餐盘，让用户一眼看懂交互
  const [selectedIds, setSelectedIds] = useState(['steamed-buns']);
  const [focusedItem, setFocusedItem] = useState(items[1]);
  const [pokeCount, setPokeCount] = useState(0);

  const handlePoke = (item) => {
    setFocusedItem(item);
    setPokeCount((c) => c + 1);
    setSelectedIds((prev) =>
      prev.includes(item.id) ? prev.filter((id) => id !== item.id) : [...prev, item.id]
    );
  };

  // 统计当前餐盘涵盖的食物类别与总耗时
  const selectedItems = items.filter((it) => selectedIds.includes(it.id));
  const coveredCategories = Array.from(
    new Set(selectedItems.flatMap((it) => it.categories))
  );
  const totalMinutes = selectedItems.reduce(
    (sum, it) => sum + (parseInt(it.timeCost, 10) || 0),
    0
  );
  const isQualified = coveredCategories.length >= 3;

  return (
    <header id="hero-table" className="relative pt-6 sm:pt-10 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* 背景水彩装饰盘光晕 */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full blur-3xl opacity-25"
        style={{ background: 'radial-gradient(circle, var(--accent-amber), transparent 70%)' }}
      />
      <div
        className="pointer-events-none absolute top-1/3 -left-28 w-80 h-80 rounded-full blur-3xl opacity-20"
        style={{ background: 'radial-gradient(circle, var(--accent-red), transparent 70%)' }}
      />

      <div className="max-w-6xl mx-auto">
        {/* 复古编辑部双线报头 Masthead */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="border-t-4 border-b-2 py-3 sm:py-4 mb-8 sm:mb-10"
          style={{ borderColor: 'var(--ink-primary)' }}
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-3 font-semibold tracking-widest" style={{ color: 'var(--ink-secondary)' }}>
              <span
                className="px-2 py-0.5 font-bold text-white rounded-xs"
                style={{ backgroundColor: 'var(--accent-red)' }}
              >
                {meta.issue}
              </span>
              <span>{meta.affiliation}</span>
            </div>

            <div className="text-center">
              <div className="font-editorial text-xl sm:text-2xl font-black tracking-[0.35em]">
                {meta.journalName}
              </div>
              <div
                className="font-display-en text-[10px] tracking-[0.28em] uppercase mt-0.5"
                style={{ color: 'var(--ink-muted)' }}
              >
                {meta.journalEn}
              </div>
            </div>

            <div className="flex items-center gap-2 font-semibold tracking-wider" style={{ color: 'var(--ink-secondary)' }}>
              <span>{meta.dateText}</span>
            </div>
          </div>

          <div
            className="mt-2.5 pt-2 border-t text-center text-[11px] sm:text-xs tracking-[0.18em]"
            style={{ borderColor: 'var(--border-ink)', color: 'var(--ink-muted)' }}
          >
            {meta.deckRule}
          </div>
        </motion.div>

        {/* 主标题与小组署名区 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10 sm:mb-12">
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="inline-flex flex-wrap items-center gap-2 mb-4">
                <span
                  className="px-3 py-1 rounded-full text-xs font-bold tracking-wider"
                  style={{
                    backgroundColor: 'var(--accent-amber-soft)',
                    color: 'var(--accent-amber)',
                    border: '1px solid var(--accent-amber)'
                  }}
                >
                  {meta.groupLabel} · {meta.authors.join(' / ')}
                </span>
              </div>

              <h1 className="font-editorial font-black leading-[1.08] tracking-tight">
                <span className="block text-4xl sm:text-6xl md:text-7xl mb-1 sm:mb-2">
                  {meta.titleQuestion}
                </span>
                <span className="relative inline-block text-4xl sm:text-6xl md:text-7xl" style={{ color: 'var(--accent-red)' }}>
                  {meta.titleMain}
                  <motion.svg
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.1, delay: 0.55, ease: 'easeOut' }}
                    viewBox="0 0 320 16"
                    className="w-full h-3 sm:h-4 mt-1"
                    fill="none"
                  >
                    <motion.path
                      d="M4 11 C85 3, 225 3, 316 11"
                      stroke="var(--accent-amber)"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                  </motion.svg>
                </span>
              </h1>

              <p
                className="mt-4 sm:mt-5 text-base sm:text-lg leading-relaxed max-w-2xl"
                style={{ color: 'var(--ink-secondary)' }}
              >
                {meta.subtitle}
              </p>
            </motion.div>
          </div>

          {/* 右侧复古印章与核心反差速览卡 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.75, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <div className="stamp-card rounded-2xl p-5 relative overflow-hidden">
              <img
                src="./assets/posters/watercolor-plate.png"
                alt="水彩早餐盘"
                className="w-24 h-24 object-cover rounded-full absolute -right-4 -bottom-4 opacity-30 pointer-events-none"
              />
              <div className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: 'var(--accent-red)' }}>
                ◆ 核心数据速览 · DATA SNAPSHOT
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl" style={{ backgroundColor: 'var(--bg-elevated)' }}>
                  <div className="font-editorial text-2xl sm:text-3xl font-black tabular-nums" style={{ color: 'var(--accent-blue)' }}>
                    96%
                  </div>
                  <div className="text-[11px] mt-0.5" style={{ color: 'var(--ink-secondary)' }}>
                    深知不吃早餐有害
                  </div>
                </div>
                <div className="p-3 rounded-xl" style={{ backgroundColor: 'var(--bg-elevated)' }}>
                  <div className="font-editorial text-2xl sm:text-3xl font-black tabular-nums" style={{ color: 'var(--accent-red)' }}>
                    54.6%
                  </div>
                  <div className="text-[11px] mt-0.5" style={{ color: 'var(--ink-secondary)' }}>
                    五地高校每日早餐均值
                  </div>
                </div>
              </div>
              <p className="text-xs mt-3 leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                先在下方餐桌戳一戳你今天吃了什么，再向下滚动揭开背后的「时间贫困」账本。
              </p>
            </div>
          </motion.div>
        </div>

        {/* 互动主舞台：「戳一戳」早八早餐餐桌 */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="editorial-card rounded-3xl p-5 sm:p-7 lg:p-8 halftone-bg"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-6">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase mb-1" style={{ color: 'var(--accent-red)' }}>
                <Sparkles className="w-4 h-4" />
                <span>{tableData.promptBadge}</span>
              </div>
              <p className="text-xs sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
                {tableData.promptHint}
              </p>
            </div>

            <div className="flex items-center gap-2 self-start md:self-auto">
              <button
                type="button"
                onClick={() => {
                  setSelectedIds(['hot-dry-noodles']);
                  setFocusedItem(items[0]);
                }}
                className="px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-opacity hover:opacity-85"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  color: 'var(--ink-primary)',
                  border: '1px solid var(--border-ink)'
                }}
              >
                华科早八典型单品
              </button>
              <button
                type="button"
                onClick={() => setSelectedIds([])}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-opacity hover:opacity-85"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  color: 'var(--ink-secondary)',
                  border: '1px solid var(--border-ink)'
                }}
              >
                <RotateCcw className="w-3 h-3" />
                空腹清空
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* 左侧 8 款早餐网格 */}
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-3.5">
              {items.map((item) => (
                <DishCard
                  key={item.id}
                  item={item}
                  isSelected={selectedIds.includes(item.id)}
                  isFocused={focusedItem?.id === item.id}
                  onPoke={handlePoke}
                  categoryLabels={categoryLabels}
                />
              ))}
            </div>

            {/* 右侧：被戳中食物的弹出情报卡 + 我的今日餐盘实时营养诊断 */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-4">
              <AnimatePresence mode="wait">
                {focusedItem && (
                  <motion.div
                    key={`${focusedItem.id}-${pokeCount}`}
                    initial={{ opacity: 0, y: 14, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 26 }}
                    className="stamp-card rounded-2xl p-5 relative"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <BreakfastIllustration id={focusedItem.id} className="w-16 h-16 shrink-0" />
                        <div>
                          <span
                            className="inline-block px-2 py-0.5 rounded text-[10px] font-bold mb-1"
                            style={{
                              backgroundColor: 'var(--accent-red-soft)',
                              color: 'var(--accent-red)'
                            }}
                          >
                            {focusedItem.portableTag}
                          </span>
                          <h3 className="font-editorial text-xl font-black">
                            {focusedItem.name}
                          </h3>
                          <p className="font-display-en text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                            {focusedItem.en}
                          </p>
                        </div>
                      </div>
                      <span
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold tabular-nums shrink-0"
                        style={{
                          backgroundColor: 'var(--bg-elevated)',
                          color: 'var(--ink-secondary)'
                        }}
                      >
                        <Flame className="w-3 h-3" style={{ color: 'var(--accent-amber)' }} />
                        {focusedItem.kcal}
                      </span>
                    </div>

                    <p
                      className="mt-3.5 text-xs sm:text-sm leading-relaxed p-3 rounded-xl"
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        color: 'var(--ink-primary)'
                      }}
                    >
                      “{focusedItem.quote}”
                    </p>

                    <div className="mt-3 flex items-center justify-between text-xs" style={{ color: 'var(--ink-muted)' }}>
                      <span className="font-semibold" style={{ color: 'var(--accent-blue)' }}>
                        数据映射：{focusedItem.statBadge}
                      </span>
                      <span>预估耗时 {focusedItem.timeCost}</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* 我的今日餐盘：膳食指南 ≥3 类食物实时测评仪 */}
              <div
                className="rounded-2xl p-4 sm:p-5 border"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: isQualified ? 'var(--accent-green)' : 'var(--border-strong)'
                }}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-bold tracking-wider uppercase" style={{ color: 'var(--ink-secondary)' }}>
                    我的今日餐盘 · 膳食多样性实时诊断
                  </span>
                  <span
                    className="px-2.5 py-0.5 rounded-full text-xs font-bold tabular-nums"
                    style={{
                      backgroundColor: isQualified ? 'var(--accent-green-soft)' : 'var(--accent-amber-soft)',
                      color: isQualified ? 'var(--accent-green)' : 'var(--accent-amber)'
                    }}
                  >
                    已覆盖 {coveredCategories.length} / 4 类食物
                  </span>
                </div>

                {/* 四大膳食类别点亮槽 */}
                <div className="grid grid-cols-4 gap-2 mb-3.5">
                  {Object.entries(categoryLabels).map(([key, info]) => {
                    const active = coveredCategories.includes(key);
                    return (
                      <motion.div
                        key={key}
                        animate={{ scale: active ? [0.96, 1.04, 1] : 1 }}
                        className="p-2 rounded-xl text-center border transition-all"
                        style={{
                          backgroundColor: active ? `${info.color}18` : 'var(--bg-paper)',
                          borderColor: active ? info.color : 'var(--border-ink)',
                          opacity: active ? 1 : 0.55
                        }}
                      >
                        <div className="text-xs font-bold" style={{ color: active ? info.color : 'var(--ink-muted)' }}>
                          {info.name}
                        </div>
                        <div className="text-[10px] tabular-nums mt-0.5" style={{ color: 'var(--ink-muted)' }}>
                          全国 {info.rate}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* 实时诊断结论 */}
                <div className="flex items-start gap-2.5 text-xs leading-relaxed">
                  {selectedItems.length === 0 ? (
                    <>
                      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-red)' }} />
                      <span style={{ color: 'var(--ink-secondary)' }}>
                        <strong>空腹早八状态：</strong>餐盘为空！你正和全国 <strong>35%</strong> 无法每天吃早餐的人、以及超过四成大学生一样空腹迎战上午。
                      </span>
                    </>
                  ) : isQualified ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-green)' }} />
                      <span style={{ color: 'var(--ink-secondary)' }}>
                        <strong>营养多样性达标！</strong>集齐 {coveredCategories.length} 类食物，击败全国 <strong>55.3%</strong> 的单一早餐人群——但预估进食需 <strong>{totalMinutes} 分钟</strong>，早八还来得及吗？
                      </span>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-amber)' }} />
                      <span style={{ color: 'var(--ink-secondary)' }}>
                        <strong>落入 55.3%「吃饱但没吃好」区间：</strong>《中国居民膳食指南》建议早餐至少含 3 类食物，当前仅 {coveredCategories.length} 类（耗时约 {totalMinutes} 分钟），试着再戳一份蔬果或奶豆？
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 向下滚动引导按钮 */}
        <div className="mt-10 text-center">
          <motion.button
            onClick={onStartReading}
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex flex-col items-center gap-1.5 text-xs font-bold tracking-widest uppercase cursor-pointer"
            style={{ color: 'var(--ink-muted)' }}
          >
            <span>向下滚动 · 进入 7:40 早八现场</span>
            <ChevronDown className="w-4 h-4" style={{ color: 'var(--accent-red)' }} />
          </motion.button>
        </div>
      </div>
    </header>
  );
}
