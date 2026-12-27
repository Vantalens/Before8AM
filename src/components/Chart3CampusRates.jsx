import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Info, GraduationCap } from 'lucide-react';
import { PosterTriggerButton } from './MotionPrimitives.jsx';

export default function Chart3CampusRates({ data, hustSurvey, onOpenPoster }) {
  const [activeCampus, setActiveCampus] = useState(data.campuses[4]); // 默认展开最低值：南充·川北医学院 44.0%
  const maxAxis = 70; // 与小组手绘原图横轴 0% - 70% 保持一致

  return (
    <div className="editorial-card rounded-3xl p-5 sm:p-8 mt-10">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b" style={{ borderColor: 'var(--border-ink)' }}>
        <div>
          <span
            className="inline-block px-2.5 py-1 rounded text-xs font-bold tracking-wider mb-2"
            style={{ backgroundColor: 'var(--accent-blue-soft)', color: 'var(--accent-blue)' }}
          >
            {data.badge}
          </span>
          <h3 className="font-editorial text-2xl sm:text-3xl font-black leading-tight">
            {data.title}
          </h3>
          <p className="text-xs sm:text-sm mt-1.5" style={{ color: 'var(--ink-secondary)' }}>
            {data.subtitle}
          </p>
        </div>
        <PosterTriggerButton onClick={() => onOpenPoster(2)} />
      </div>

      {/* 主体横轴对比图（横轴 0% — 70% + 五地均值 54.6% 基准虚线） */}
      <div className="mt-6 p-5 sm:p-6 rounded-2xl border relative" style={{ backgroundColor: 'var(--bg-paper)', borderColor: 'var(--border-ink)' }}>
        <div className="flex items-center justify-between text-xs font-bold mb-5" style={{ color: 'var(--ink-secondary)' }}>
          <span>点击任意高校条目查看样本详情</span>
          <span className="px-2.5 py-1 rounded-full" style={{ backgroundColor: 'var(--accent-red-soft)', color: 'var(--accent-red)' }}>
            虚线基准：五地均值 {data.meanValue}%
          </span>
        </div>

        <div className="relative space-y-4">
          {/* 五地均值 54.6% 纵向贯穿虚线（在 sm 及以上屏幕精确定位到条形容器对应比例处） */}
          <div className="space-y-3.5">
            {data.campuses.map((item, idx) => {
              const isSelected = activeCampus?.city === item.city;
              const barPct = Math.min(100, (item.value / maxAxis) * 100);
              const meanPct = (data.meanValue / maxAxis) * 100;

              return (
                <motion.button
                  key={item.city}
                  type="button"
                  onClick={() => setActiveCampus(item)}
                  whileHover={{ x: 3 }}
                  className="w-full text-left p-3 rounded-xl border transition-all cursor-pointer"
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
                        style={{ color: item.highlight ? 'var(--accent-red)' : 'var(--accent-blue)' }}
                      />
                      <span className="font-editorial font-bold text-sm">{item.city}</span>
                    </div>

                    <div className="sm:col-span-7 relative h-7 rounded-lg flex items-center" style={{ backgroundColor: 'var(--bg-elevated)' }}>
                      {/* 54.6% 均值参考线 */}
                      <div
                        className="absolute top-0 bottom-0 z-10 border-l-2 border-dashed"
                        style={{
                          left: `${meanPct}%`,
                          borderColor: 'var(--accent-red)'
                        }}
                        title={`五地均值 ${data.meanValue}%`}
                      />
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${barPct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.95, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-lg bar-stripe-pattern"
                        style={{
                          backgroundColor: item.highlight ? 'var(--accent-amber)' : 'var(--accent-blue)'
                        }}
                      />
                    </div>

                    <div className="sm:col-span-2 flex sm:justify-end items-baseline gap-1">
                      <span
                        className="font-editorial text-xl font-black tabular-nums"
                        style={{ color: item.highlight ? 'var(--accent-red)' : 'var(--accent-blue)' }}
                      >
                        {item.value.toFixed(1)}%
                      </span>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* 横轴刻度 */}
          <div className="hidden sm:grid sm:grid-cols-12 gap-4 pt-2 text-[11px] tabular-nums" style={{ color: 'var(--ink-muted)' }}>
            <div className="sm:col-span-3">横轴：每天吃早餐学生比例</div>
            <div className="sm:col-span-7 flex justify-between">
              <span>0%</span>
              <span>35%</span>
              <span style={{ color: 'var(--accent-red)', fontWeight: 700 }}>均值 54.6%</span>
              <span>70%</span>
            </div>
            <div className="sm:col-span-2" />
          </div>
        </div>

        {/* 选中高校的文献与样本详情卡片 */}
        <AnimatePresence mode="wait">
          {activeCampus && (
            <motion.div
              key={activeCampus.city}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="mt-5 p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-strong)' }}
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                  <span style={{ color: 'var(--accent-red)' }}>{activeCampus.city}</span>
                  <span>·</span>
                  <span style={{ color: 'var(--ink-secondary)' }}>{activeCampus.year}</span>
                  <span>·</span>
                  <span className="px-2 py-0.5 rounded" style={{ backgroundColor: 'var(--bg-elevated)' }}>
                    {activeCampus.sample}（{activeCampus.author}）
                  </span>
                </div>
                <p className="text-xs sm:text-sm mt-1.5 leading-relaxed" style={{ color: 'var(--ink-primary)' }}>
                  {activeCampus.detail}
                </p>
              </div>
              <div className="font-editorial text-3xl font-black tabular-nums shrink-0" style={{ color: activeCampus.highlight ? 'var(--accent-red)' : 'var(--accent-blue)' }}>
                {activeCampus.value.toFixed(1)}%
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 华科 160 份问卷预留自动挂载面板（当 story-content.js 中 hustSurvey.enabled = true 时自动出现） */}
      {hustSurvey?.enabled && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-6 stamp-card rounded-2xl p-5 sm:p-6"
        >
          <div className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase mb-1" style={{ color: 'var(--accent-red)' }}>
            <GraduationCap className="w-4 h-4" />
            <span>本校微观实证 · N = {hustSurvey.sampleSize}</span>
          </div>
          <h4 className="font-editorial text-xl font-black">{hustSurvey.title}</h4>
          <p className="text-xs mt-1 mb-4" style={{ color: 'var(--ink-secondary)' }}>
            {hustSurvey.subtitle}
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {hustSurvey.metrics.map((m, idx) => (
              <div key={idx} className="p-3.5 rounded-xl" style={{ backgroundColor: 'var(--bg-elevated)' }}>
                <div className="font-editorial text-2xl font-black tabular-nums" style={{ color: 'var(--accent-red)' }}>
                  {m.value}
                </div>
                <div className="text-xs font-bold mt-1">{m.label}</div>
                <div className="text-[11px] mt-0.5" style={{ color: 'var(--ink-muted)' }}>{m.note}</div>
              </div>
            ))}
          </div>
          <p className="text-xs mt-3.5 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            {hustSurvey.summary}
          </p>
        </motion.div>
      )}

      {/* 口径排除注释与数据来源 */}
      <div className="mt-5 pt-4 border-t text-[11px] space-y-1 leading-relaxed" style={{ borderColor: 'var(--border-ink)', color: 'var(--ink-muted)' }}>
        <p className="flex items-start gap-1.5">
          <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
          <span>{data.excludedNote}</span>
        </p>
        <p className="font-semibold">数据来源：{data.source}</p>
      </div>
    </div>
  );
}
