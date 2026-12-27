import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, AlertOctagon, CheckCircle2, Sparkles, Footprints } from 'lucide-react';

export default function MorningMathSimulator({ simData }) {
  const [selectedRouteId, setSelectedRouteId] = useState(simData.routes[0].id);
  const [activeInterventions, setActiveInterventions] = useState([]);

  const currentRoute =
    simData.routes.find((r) => r.id === selectedRouteId) || simData.routes[0];

  const toggleIntervention = (id) => {
    setActiveInterventions((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const rawTotalMin = currentRoute.steps.reduce((acc, s) => acc + s.min, 0);
  const savedMin = simData.interventions
    .filter((i) => activeInterventions.includes(i.id))
    .reduce((acc, i) => acc + i.savedMin, 0);
  const nutritionBoost = simData.interventions
    .filter((i) => activeInterventions.includes(i.id))
    .reduce((acc, i) => acc + i.nutritionBoost, 0);

  const effectiveTotalMin =
    currentRoute.id === 'skip-all'
      ? rawTotalMin
      : Math.max(12, rawTotalMin - savedMin);

  const isLate = effectiveTotalMin > simData.windowMinutes;
  const diffMin = effectiveTotalMin - simData.windowMinutes;

  const arrivalTotalMinutes = 7 * 60 + 40 + effectiveTotalMin;
  const arrivalH = String(Math.floor(arrivalTotalMinutes / 60)).padStart(2, '0');
  const arrivalM = String(arrivalTotalMinutes % 60).padStart(2, '0');
  const arrivalClock = `${arrivalH}:${arrivalM}`;

  const effectiveNutrition = Math.min(
    4,
    currentRoute.nutritionScore + (currentRoute.id === 'skip-all' ? 0 : nutritionBoost)
  );
  const maxAxisMin = 32;

  return (
    <div className="h-full editorial-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between">
      <div
        className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b"
        style={{ borderColor: 'var(--border-ink)' }}
      >
        <div>
          <div
            className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase mb-1"
            style={{ color: 'var(--accent-red)' }}
          >
            <Footprints className="w-3.5 h-3.5" />
            <span>交互沙盘 · 07:40 华科早八「生存算术」推演</span>
          </div>
          <h3 className="font-editorial text-xl sm:text-2xl font-black">
            距离早八仅剩 {simData.windowMinutes} 分钟，你会怎么选？
          </h3>
        </div>

        {/* 实时抵达打卡钟 */}
        <div
          className="flex items-center gap-3 px-4 py-2.5 rounded-2xl border-2 self-start md:self-auto shrink-0"
          style={{
            backgroundColor: isLate ? 'var(--accent-red-soft)' : 'var(--accent-green-soft)',
            borderColor: isLate ? 'var(--accent-red)' : 'var(--accent-green)'
          }}
        >
          <Clock
            className="w-5 h-5 shrink-0"
            style={{ color: isLate ? 'var(--accent-red)' : 'var(--accent-green)' }}
          />
          <div>
            <div className="text-[11px] font-bold" style={{ color: 'var(--ink-secondary)' }}>
              预计踏入教室（08:00 上课）
            </div>
            <div className="flex items-baseline gap-2">
              <span
                className="font-editorial text-2xl font-black tabular-nums leading-none"
                style={{ color: isLate ? 'var(--accent-red)' : 'var(--accent-green)' }}
              >
                {arrivalClock}
              </span>
              <span
                className="text-xs font-bold"
                style={{ color: isLate ? 'var(--accent-red)' : 'var(--accent-green)' }}
              >
                {isLate ? `迟到 +${diffMin} 分钟` : `提前 ${Math.abs(diffMin)} 分钟踩点`}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 四种早八策略选择器（标题严格单行无孤字） */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2.5 my-3.5">
        {simData.routes.map((route) => {
          const active = route.id === selectedRouteId;
          return (
            <motion.button
              key={route.id}
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedRouteId(route.id)}
              className="p-3.5 rounded-2xl border-2 text-left cursor-pointer transition-all flex flex-col justify-between"
              style={{
                backgroundColor: active ? 'var(--bg-elevated)' : 'var(--bg-paper)',
                borderColor: active ? 'var(--accent-red)' : 'var(--border-ink)'
              }}
            >
              <div className="flex items-center justify-between gap-1.5 mb-1.5">
                <span
                  className="px-2 py-0.5 rounded text-[10px] font-extrabold"
                  style={{
                    backgroundColor: active ? 'var(--accent-red)' : 'var(--bg-elevated)',
                    color: active ? '#fff' : 'var(--ink-secondary)'
                  }}
                >
                  {route.code || '方案'}
                </span>
                <span
                  className="text-[11px] font-bold truncate"
                  style={{ color: active ? 'var(--accent-red)' : 'var(--ink-muted)' }}
                >
                  {route.tag}
                </span>
              </div>
              <div className="font-editorial font-bold text-sm sm:text-[15px] whitespace-nowrap truncate">
                {route.name}
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* 动态分段耗时条 vs 20分钟早八红线 */}
      <div className="p-4 sm:p-5 rounded-2xl" style={{ backgroundColor: 'var(--bg-paper)' }}>
        <div
          className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold mb-2.5"
          style={{ color: 'var(--ink-secondary)' }}
        >
          <span>07:40 从宿舍出发</span>
          <span>
            总耗时：<strong>{effectiveTotalMin} 分钟</strong>
            {savedMin > 0 && currentRoute.id !== 'skip-all'
              ? `（制度弹性已省 ${rawTotalMin - effectiveTotalMin} 分钟）`
              : ''}
          </span>
        </div>

        <div className="relative pt-6 pb-2">
          {/* 20分钟早八死线标尺 */}
          <div
            className="absolute top-0 bottom-0 z-20 border-l-2 border-dashed flex flex-col items-start pointer-events-none"
            style={{
              left: `${(simData.windowMinutes / maxAxisMin) * 100}%`,
              borderColor: 'var(--accent-red)'
            }}
          >
            <span
              className="-translate-x-1/2 px-2 py-0.5 rounded text-[10px] font-bold text-white whitespace-nowrap shadow-xs"
              style={{ backgroundColor: 'var(--accent-red)' }}
            >
              08:00 早八死线 (20m)
            </span>
          </div>

          {/* 堆叠动态时间条 */}
          <div
            className="w-full h-10 rounded-xl overflow-hidden flex p-1 gap-1"
            style={{ backgroundColor: 'var(--bg-elevated)' }}
          >
            <AnimatePresence mode="popLayout">
              {currentRoute.steps.map((step, idx) => {
                const ratio = effectiveTotalMin / rawTotalMin;
                const scaledMin = step.min * ratio;
                const widthPct = (scaledMin / maxAxisMin) * 100;
                return (
                  <motion.div
                    key={`${currentRoute.id}-${step.label}`}
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: `${widthPct}%`, opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    transition={{ duration: 0.45, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                    style={{ backgroundColor: step.color }}
                    className="h-full rounded-lg flex items-center justify-center px-2 text-white text-xs font-bold whitespace-nowrap overflow-hidden"
                    title={`${step.label}：${Math.round(scaledMin)} 分钟`}
                  >
                    <span className="truncate drop-shadow-2xs">
                      {step.label} {Math.round(scaledMin)}m
                    </span>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* 图例说明与三维指标反馈 */}
        <div className="mt-3.5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-8 flex items-start gap-2.5 text-xs sm:text-[13.5px] leading-relaxed">
            {isLate ? (
              <AlertOctagon className="w-4.5 h-4.5 shrink-0 mt-0.5" style={{ color: 'var(--accent-red)' }} />
            ) : (
              <CheckCircle2 className="w-4.5 h-4.5 shrink-0 mt-0.5" style={{ color: 'var(--accent-green)' }} />
            )}
            <span style={{ color: 'var(--ink-primary)' }}>
              {savedMin > 0 && !isLate && currentRoute.id === 'dine-in'
                ? '破局成功！校园供餐弹性优化后，原本无解的 29 分钟堂食算术题被压缩进 20 分钟窗口内，兼顾了热食与准点。'
                : currentRoute.verdict}
            </span>
          </div>

          <div className="lg:col-span-4 grid grid-cols-2 gap-2.5">
            <div
              className="py-2 px-3 rounded-xl border text-center"
              style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-ink)' }}
            >
              <div className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>上午饱腹续航</div>
              <div
                className="font-editorial text-lg font-black tabular-nums"
                style={{ color: 'var(--accent-blue)' }}
              >
                {currentRoute.satiety}%
              </div>
            </div>
            <div
              className="py-2 px-3 rounded-xl border text-center"
              style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-ink)' }}
            >
              <div className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>膳食种类覆盖</div>
              <div
                className="font-editorial text-lg font-black tabular-nums"
                style={{
                  color: effectiveNutrition >= 3 ? 'var(--accent-green)' : 'var(--accent-amber)'
                }}
              >
                {effectiveNutrition} 类 {effectiveNutrition >= 3 ? '达标' : '偏低'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 制度齿轮弹性开关 */}
      <div className="mt-3.5 pt-3.5 border-t" style={{ borderColor: 'var(--border-ink)' }}>
        <div className="flex items-center gap-1.5 text-xs font-bold mb-2.5" style={{ color: 'var(--accent-blue)' }}>
          <Sparkles className="w-3.5 h-3.5" />
          <span>试着拨动「制度的齿轮」：留出一点校园供餐弹性，这道无解算术题能解开吗？</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {simData.interventions.map((item) => {
            const enabled = activeInterventions.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleIntervention(item.id)}
                className="flex items-start gap-3 p-3.5 rounded-2xl border text-left cursor-pointer transition-all"
                style={{
                  backgroundColor: enabled ? 'var(--accent-blue-soft)' : 'var(--bg-card)',
                  borderColor: enabled ? 'var(--accent-blue)' : 'var(--border-ink)'
                }}
              >
                <div
                  className="w-9 h-5 rounded-full p-0.5 transition-colors shrink-0 mt-0.5 flex items-center"
                  style={{
                    backgroundColor: enabled ? 'var(--accent-blue)' : 'var(--border-strong)',
                    justifyContent: enabled ? 'flex-end' : 'flex-start'
                  }}
                >
                  <motion.span layout className="w-4 h-4 rounded-full bg-white block shadow" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs sm:text-[13.5px] font-bold">
                    {item.label}
                    <span className="ml-1.5 text-xs font-extrabold" style={{ color: 'var(--accent-blue)' }}>
                      (-{item.savedMin} min)
                    </span>
                  </div>
                  <p className="text-[11.5px] mt-0.5 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {item.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
