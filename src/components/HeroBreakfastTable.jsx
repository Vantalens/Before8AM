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

function DishCard({ item, isSelected, isFocused, onPoke, categoryLabels }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 10, y: px * 10 });
  };

  return (
    <motion.button
      type="button"
      onClick={() => onPoke(item)}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      whileTap={{ scale: 0.95 }}
      animate={{
        rotateX: tilt.x,
        rotateY: tilt.y,
        y: isSelected ? -2 : 0
      }}
      transition={{ type: 'spring', stiffness: 340, damping: 24 }}
      style={{
        transformStyle: 'preserve-3d',
        backgroundColor: isSelected ? 'var(--bg-elevated)' : 'var(--bg-card)',
        borderColor: isFocused
          ? 'var(--accent-red)'
          : isSelected
          ? 'var(--accent-amber)'
          : 'var(--border-ink)'
      }}
      className="group h-full flex flex-col items-center justify-between p-2.5 sm:p-3 rounded-2xl border-2 text-left cursor-pointer transition-shadow hover:shadow-lg"
    >
      <div className="w-full flex items-center justify-between gap-1">
        <span
          className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold tabular-nums"
          style={{
            backgroundColor: 'var(--bg-paper)',
            color: 'var(--ink-muted)'
          }}
        >
          <Clock className="w-2.5 h-2.5" />
          {item.timeCost}
        </span>

        <span
          className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold transition-transform group-hover:scale-110 shrink-0"
          style={{
            backgroundColor: isSelected ? 'var(--accent-red)' : 'var(--bg-paper)',
            color: isSelected ? '#fff' : 'var(--ink-secondary)',
            border: '1px solid var(--border-ink)'
          }}
        >
          {isSelected ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
        </span>
      </div>

      <motion.div
        animate={isFocused ? { scale: [1, 1.08, 1.02], rotate: [0, -2, 2, 0] } : { scale: 1 }}
        transition={{ duration: 0.38 }}
        className="my-0.5"
      >
        <BreakfastIllustration id={item.id} className="w-15 h-15 sm:w-16 sm:h-16 drop-shadow-xs" />
      </motion.div>

      <div className="w-full text-center">
        <div className="font-editorial font-bold text-[13px] sm:text-sm tracking-tight whitespace-nowrap truncate">
          {item.name}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-1 mt-1">
          {item.categories.map((cat) => (
            <span
              key={cat}
              className="px-1.5 py-0.5 rounded text-[9.5px] font-bold leading-none"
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
    <header id="hero-table" className="scroll-mt-[52px] relative pt-3 pb-4 overflow-hidden">
      <div
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full blur-3xl opacity-20"
        style={{ background: 'radial-gradient(circle, var(--accent-amber), transparent 70%)' }}
      />

      <div className="master-container">
        {/* 紧凑双线报头 Masthead */}
        <div
          className="border-t-2 border-b py-1.5 sm:py-2 mb-3.5"
          style={{ borderColor: 'var(--ink-primary)' }}
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-1 text-xs">
            <div className="flex items-center gap-2 font-semibold tracking-wider" style={{ color: 'var(--ink-secondary)' }}>
              <span
                className="px-2 py-0.5 font-bold text-white rounded-xs text-[10.5px]"
                style={{ backgroundColor: 'var(--accent-red)' }}
              >
                {meta.issue}
              </span>
              <span>{meta.affiliation}</span>
            </div>

            <div className="flex items-baseline gap-2.5">
              <span className="font-editorial text-base sm:text-lg font-black tracking-[0.28em]">
                {meta.journalName}
              </span>
              <span
                className="hidden md:inline font-display-en text-[9.5px] tracking-[0.2em] uppercase"
                style={{ color: 'var(--ink-muted)' }}
              >
                {meta.journalEn}
              </span>
            </div>

            <div className="font-semibold tracking-wider text-[11.5px]" style={{ color: 'var(--ink-secondary)' }}>
              {meta.dateText}
            </div>
          </div>
        </div>

        {/* 主标题（左 7 列）与三项核心数据速览卡（右 5 列）紧凑并置 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-stretch mb-4">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="inline-flex flex-wrap items-center gap-2 mb-1.5">
                <span
                  className="px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wider"
                  style={{
                    backgroundColor: 'var(--accent-amber-soft)',
                    color: 'var(--accent-amber)',
                    border: '1px solid var(--accent-amber)'
                  }}
                >
                  {meta.groupLabel} · {meta.authors.join(' / ')}
                </span>
              </div>

              <h1 className="font-editorial font-black leading-[1.1] tracking-tight">
                <span className="text-3xl sm:text-4xl xl:text-[2.75rem] mr-2.5 inline-block">
                  {meta.titleQuestion}
                </span>
                <span
                  className="relative inline-block text-3xl sm:text-4xl xl:text-[2.75rem]"
                  style={{ color: 'var(--accent-red)' }}
                >
                  {meta.titleMain}
                </span>
              </h1>
            </div>

            <p
              className="mt-2 text-xs sm:text-[14.5px] leading-[1.68] max-w-3xl"
              style={{ color: 'var(--ink-secondary)' }}
            >
              {meta.subtitle}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="h-full stamp-card rounded-2xl px-4 py-3 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-[11px] font-bold tracking-widest uppercase" style={{ color: 'var(--accent-red)' }}>
                  ◆ 核心数据速览 · DATA SNAPSHOT
                </span>
                <button
                  type="button"
                  onClick={onStartReading}
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold cursor-pointer transition hover:opacity-85"
                  style={{
                    backgroundColor: 'var(--accent-red)',
                    color: '#fff'
                  }}
                >
                  <span>进入 07:40 早八现场</span>
                  <ChevronDown className="w-3 h-3" />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2.5 my-auto">
                <div className="py-2 px-2.5 rounded-xl" style={{ backgroundColor: 'var(--bg-elevated)' }}>
                  <div className="font-editorial text-xl sm:text-2xl font-black tabular-nums leading-none" style={{ color: 'var(--accent-blue)' }}>
                    96%
                  </div>
                  <div className="text-[11px] mt-1 leading-tight" style={{ color: 'var(--ink-secondary)' }}>
                    清楚不吃有害
                  </div>
                </div>
                <div className="py-2 px-2.5 rounded-xl" style={{ backgroundColor: 'var(--bg-elevated)' }}>
                  <div className="font-editorial text-xl sm:text-2xl font-black tabular-nums leading-none" style={{ color: 'var(--accent-red)' }}>
                    54.6%
                  </div>
                  <div className="text-[11px] mt-1 leading-tight" style={{ color: 'var(--ink-secondary)' }}>
                    高校每日吃均值
                  </div>
                </div>
                <div className="py-2 px-2.5 rounded-xl" style={{ backgroundColor: 'var(--bg-elevated)' }}>
                  <div className="font-editorial text-xl sm:text-2xl font-black tabular-nums leading-none" style={{ color: 'var(--accent-amber)' }}>
                    55.3%
                  </div>
                  <div className="text-[11px] mt-1 leading-tight" style={{ color: 'var(--ink-secondary)' }}>
                    仅含 1–2 类食物
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 互动主舞台：「戳一戳」早八早餐餐桌（宽屏一屏完整呈现） */}
        <div className="editorial-card rounded-3xl p-4 sm:p-5 halftone-bg">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3.5">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-flex items-center gap-1 text-xs font-bold tracking-wider uppercase"
                style={{ color: 'var(--accent-red)' }}
              >
                <Sparkles className="w-3.5 h-3.5" />
                {tableData.promptBadge}
              </span>
              <span className="hidden sm:inline text-xs" style={{ color: 'var(--border-strong)' }}>|</span>
              <span className="text-xs" style={{ color: 'var(--ink-secondary)' }}>
                {tableData.promptHint}
              </span>
            </div>

            <div className="flex items-center gap-2 self-start md:self-auto shrink-0">
              <button
                type="button"
                onClick={() => {
                  setSelectedIds(['hot-dry-noodles']);
                  setFocusedItem(items[0]);
                }}
                className="px-2.5 py-1 rounded-full text-xs font-semibold cursor-pointer transition-opacity hover:opacity-85"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  color: 'var(--ink-primary)',
                  border: '1px solid var(--border-ink)'
                }}
              >
                华科热干面单品
              </button>
              <button
                type="button"
                onClick={() => setSelectedIds([])}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold cursor-pointer transition-opacity hover:opacity-85"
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 auto-rows-fr gap-2.5">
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

            <div className="lg:col-span-5 flex flex-col gap-3">
              <AnimatePresence mode="wait">
                {focusedItem && (
                  <motion.div
                    key={`${focusedItem.id}-${pokeCount}`}
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.98 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    className="stamp-card rounded-2xl p-3.5 sm:p-4 flex-1 flex flex-col justify-between"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <BreakfastIllustration id={focusedItem.id} className="w-12 h-12 shrink-0" />
                        <div>
                          <span
                            className="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold mb-0.5"
                            style={{
                              backgroundColor: 'var(--accent-red-soft)',
                              color: 'var(--accent-red)'
                            }}
                          >
                            {focusedItem.portableTag}
                          </span>
                          <h3 className="font-editorial text-base sm:text-lg font-black leading-tight">
                            {focusedItem.name}
                          </h3>
                        </div>
                      </div>
                      <span
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold tabular-nums shrink-0"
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
                      className="my-2 text-xs leading-relaxed p-2.5 rounded-xl"
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        color: 'var(--ink-primary)'
                      }}
                    >
                      “{focusedItem.quote}”
                    </p>

                    <div className="flex items-center justify-between text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                      <span className="font-bold" style={{ color: 'var(--accent-blue)' }}>
                        {focusedItem.statBadge}
                      </span>
                      <span>预估耗时 {focusedItem.timeCost}</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div
                className="rounded-2xl p-3.5 border-2 flex flex-col justify-between"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: isQualified ? 'var(--accent-green)' : 'var(--border-strong)'
                }}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold tracking-wide" style={{ color: 'var(--ink-primary)' }}>
                    我的今日餐盘 · 营养多样性诊断
                  </span>
                  <span
                    className="px-2 py-0.5 rounded-full text-[11px] font-bold tabular-nums"
                    style={{
                      backgroundColor: isQualified ? 'var(--accent-green-soft)' : 'var(--accent-amber-soft)',
                      color: isQualified ? 'var(--accent-green)' : 'var(--accent-amber)'
                    }}
                  >
                    已覆盖 {coveredCategories.length} / 4 类
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-1.5 mb-2">
                  {Object.entries(categoryLabels).map(([key, info]) => {
                    const active = coveredCategories.includes(key);
                    return (
                      <div
                        key={key}
                        className="py-1 px-1 rounded-lg text-center border transition-all"
                        style={{
                          backgroundColor: active ? `${info.color}18` : 'var(--bg-paper)',
                          borderColor: active ? info.color : 'var(--border-ink)',
                          opacity: active ? 1 : 0.6
                        }}
                      >
                        <div className="text-[11px] font-bold whitespace-nowrap" style={{ color: active ? info.color : 'var(--ink-muted)' }}>
                          {info.name}
                        </div>
                        <div className="text-[9.5px] tabular-nums" style={{ color: 'var(--ink-muted)' }}>
                          {info.rate}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex items-start gap-1.5 text-[11.5px] leading-snug">
                  {selectedItems.length === 0 ? (
                    <>
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: 'var(--accent-red)' }} />
                      <span style={{ color: 'var(--ink-secondary)' }}>
                        <strong>空腹早八状态：</strong>你正与全国 <strong>35%</strong> 不规律吃早餐的居民一样空腹迎战上午。
                      </span>
                    </>
                  ) : isQualified ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: 'var(--accent-green)' }} />
                      <span style={{ color: 'var(--ink-secondary)' }}>
                        <strong>多样性达标！</strong>集齐 {coveredCategories.length} 类食物，击败全国 <strong>55.3%</strong> 人群（总耗时约 <strong>{totalMinutes} 分钟</strong>）。
                      </span>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: 'var(--accent-amber)' }} />
                      <span style={{ color: 'var(--ink-secondary)' }}>
                        <strong>落入 55.3% 单一区间：</strong>《膳食指南》建议至少含 3 类食物，当前仅 {coveredCategories.length} 类（约 {totalMinutes} 分钟）。
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
