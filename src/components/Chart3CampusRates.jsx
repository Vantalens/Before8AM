import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { MapPin, Info, GraduationCap } from 'lucide-react';
import { PosterTriggerButton } from './MotionPrimitives.jsx';

export default function Chart3CampusRates({ data, hustSurvey, onOpenPoster }) {
  const [activeCampus, setActiveCampus] = useState(data.campuses[4]);
  const chartRef = useRef(null);
  const inView = useInView(chartRef, { once: true, amount: 0.05 });

  const maxAxis = 70;
  const meanPct = (data.meanValue / maxAxis) * 100; // 54.6 / 70 = 78.0%

  return (
    <div ref={chartRef} className="h-full editorial-card rounded-3xl p-4 sm:p-5 flex flex-col justify-between">
      <div
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3 border-b"
        style={{ borderColor: 'var(--border-ink)' }}
      >
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-0.5">
            <span
              className="inline-block px-2 py-0.5 rounded text-[11px] font-bold tracking-wider"
              style={{ backgroundColor: 'var(--accent-blue-soft)', color: 'var(--accent-blue)' }}
            >
              {data.badge}
            </span>
            <h3 className="font-editorial text-lg sm:text-xl font-black leading-tight">
              {data.title}
            </h3>
          </div>
          <p className="text-xs" style={{ color: 'var(--ink-secondary)' }}>
            {data.subtitle}
          </p>
        </div>
        <PosterTriggerButton onClick={() => onOpenPoster(2)} />
      </div>

      {/* 主体横轴对比图（精确百分比坐标轴对齐） */}
      <div
        className="my-3 p-3.5 sm:p-4 rounded-2xl border flex-1 flex flex-col justify-between"
        style={{ backgroundColor: 'var(--bg-paper)', borderColor: 'var(--border-ink)' }}
      >
        <div
          className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold mb-2.5"
          style={{ color: 'var(--ink-secondary)' }}
        >
          <span>点击任意高校行展开调查样本与文献详情</span>
          <span
            className="px-2.5 py-0.5 rounded-full"
            style={{ backgroundColor: 'var(--accent-red-soft)', color: 'var(--accent-red)' }}
          >
            红色虚线：五地均值 {data.meanValue}%
          </span>
        </div>

        <div className="space-y-2">
          {data.campuses.map((item, idx) => {
            const isSelected = activeCampus?.city === item.city;
            const barPct = Math.min(100, (item.value / maxAxis) * 100);

            return (
              <motion.button
                key={item.city}
                type="button"
                onClick={() => setActiveCampus(item)}
                whileHover={{ x: 2 }}
                className="w-full text-left py-2 px-2.5 rounded-xl border transition-all cursor-pointer"
                style={{
                  backgroundColor: isSelected ? 'var(--bg-card)' : 'transparent',
                  borderColor: isSelected
                    ? item.highlight
                      ? 'var(--accent-red)'
                      : 'var(--accent-blue)'
                    : 'var(--border-ink)'
                }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-center">
                  <div className="sm:col-span-3 flex items-center gap-2">
                    <MapPin
                      className="w-3.5 h-3.5 shrink-0"
                      style={{
                        color: item.highlight ? 'var(--accent-red)' : 'var(--accent-blue)'
                      }}
                    />
                    <span className="font-editorial font-bold text-sm whitespace-nowrap">
                      {item.city}
                    </span>
                  </div>

                  {/* 条形轨道：与下方刻度尺共享完全一致的 sm:col-span-7 宽度与坐标系 */}
                  <div
                    className="sm:col-span-7 relative h-7 rounded-lg overflow-hidden"
                    style={{ backgroundColor: 'var(--bg-elevated)' }}
                  >
                    {/* 35% 中位辅助浅线 */}
                    <div
                      className="absolute top-0 bottom-0 z-10 border-l border-dotted pointer-events-none"
                      style={{ left: '50%', borderColor: 'var(--border-strong)' }}
                    />
                    {/* 54.6% 五地均值红色基准虚线（置于 z-20 确保清晰可见） */}
                    <div
                      className="absolute top-0 bottom-0 z-20 border-l-2 border-dashed pointer-events-none"
                      style={{
                        left: `${meanPct}%`,
                        borderColor: 'var(--accent-red)'
                      }}
                    />
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: inView ? `${barPct}%` : 0 }}
                      transition={{
                        duration: 0.85,
                        delay: idx * 0.07,
                        ease: [0.22, 1, 0.36, 1]
                      }}
                      className="h-full rounded-lg bar-stripe-pattern relative z-10"
                      style={{
                        backgroundColor: item.highlight
                          ? 'var(--accent-amber)'
                          : 'var(--accent-blue)'
                      }}
                    />
                  </div>

                  <div className="sm:col-span-2 flex sm:justify-end items-baseline">
                    <span
                      className="font-editorial text-lg sm:text-xl font-black tabular-nums leading-none"
                      style={{
                        color: item.highlight ? 'var(--accent-red)' : 'var(--accent-blue)'
                      }}
                    >
                      {item.value.toFixed(1)}%
                    </span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* 数学精确对齐的横轴刻度尺（与 sm:col-span-7 轨道像素级对齐：0% / 35%=50% / 均值54.6%=78% / 70%=100%） */}
        <div
          className="hidden sm:grid sm:grid-cols-12 gap-4 px-3 pt-2.5 text-[11px] tabular-nums items-center"
          style={{ color: 'var(--ink-muted)' }}
        >
          <div className="sm:col-span-3 font-semibold">横轴：每日早餐学生比例</div>
          <div className="sm:col-span-7 relative h-5">
            <span className="absolute left-0 top-0">0%</span>
            <span className="absolute left-1/2 -translate-x-1/2 top-0">35%</span>
            <span
              className="absolute -translate-x-1/2 top-0 font-bold whitespace-nowrap"
              style={{ left: `${meanPct}%`, color: 'var(--accent-red)' }}
            >
              ▲ 均值 54.6%
            </span>
            <span className="absolute right-0 top-0">70%</span>
          </div>
          <div className="sm:col-span-2" />
        </div>

        {/* 选中高校的文献与样本详情卡片 */}
        <AnimatePresence mode="wait">
          {activeCampus && (
            <motion.div
              key={activeCampus.city}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22 }}
              className="mt-3 p-3 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-strong)'
              }}
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                  <span style={{ color: 'var(--accent-red)' }}>{activeCampus.city}</span>
                  <span>·</span>
                  <span style={{ color: 'var(--ink-secondary)' }}>{activeCampus.year}</span>
                  <span>·</span>
                  <span
                    className="px-2 py-0.5 rounded"
                    style={{ backgroundColor: 'var(--bg-elevated)' }}
                  >
                    {activeCampus.sample}（{activeCampus.author}）
                  </span>
                </div>
                <p
                  className="text-xs sm:text-[13.5px] mt-1 leading-relaxed"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {activeCampus.detail}
                </p>
              </div>
              <div
                className="font-editorial text-2xl sm:text-3xl font-black tabular-nums shrink-0"
                style={{
                  color: activeCampus.highlight ? 'var(--accent-red)' : 'var(--accent-blue)'
                }}
              >
                {activeCampus.value.toFixed(1)}%
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 华科 160 份问卷预留自动挂载面板 */}
      {hustSurvey?.enabled && (
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-5 stamp-card rounded-2xl p-5"
        >
          <div
            className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase mb-1"
            style={{ color: 'var(--accent-red)' }}
          >
            <GraduationCap className="w-4 h-4" />
            <span>本校微观实证 · N = {hustSurvey.sampleSize}</span>
          </div>
          <h4 className="font-editorial text-lg sm:text-xl font-black">{hustSurvey.title}</h4>
          <p className="text-xs mt-1 mb-3.5" style={{ color: 'var(--ink-secondary)' }}>
            {hustSurvey.subtitle}
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {hustSurvey.metrics.map((m, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl"
                style={{ backgroundColor: 'var(--bg-elevated)' }}
              >
                <div
                  className="font-editorial text-xl sm:text-2xl font-black tabular-nums"
                  style={{ color: 'var(--accent-red)' }}
                >
                  {m.value}
                </div>
                <div className="text-xs font-bold mt-1">{m.label}</div>
                <div className="text-[11px] mt-0.5" style={{ color: 'var(--ink-muted)' }}>
                  {m.note}
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs mt-3 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            {hustSurvey.summary}
          </p>
        </motion.div>
      )}

      {/* 口径排除注释与数据来源 */}
      <div
        className="pt-3 border-t text-[11px] space-y-0.5 leading-relaxed"
        style={{ borderColor: 'var(--border-ink)', color: 'var(--ink-muted)' }}
      >
        <p className="flex items-start gap-1.5">
          <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
          <span>{data.excludedNote}</span>
        </p>
        <p className="font-semibold">数据来源：{data.source}</p>
      </div>
    </div>
  );
}
