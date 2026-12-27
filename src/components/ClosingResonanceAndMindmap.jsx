import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Quote,
  Ticket,
  GitBranch,
  BookOpen,
  ChevronDown,
  ArrowUpRight,
  Image as ImageIcon
} from 'lucide-react';
import { RevealBlock } from './MotionPrimitives.jsx';

const WAKE_OPTIONS = [
  { id: 'early', label: '07:15 前从容起床' },
  { id: 'rush', label: '07:35–07:45 极限卡点' },
  { id: 'noon', label: '没早八就一觉到中午' }
];

const FREQ_OPTIONS = [
  { id: 'daily', label: '每周 6–7 天规律吃' },
  { id: 'sometimes', label: '每周 2–5 天随缘糊弄' },
  { id: 'rare', label: '每周 0–1 天基本空腹' }
];

function getPersona(wake, freq) {
  if (freq === 'daily' && wake === 'early') {
    return {
      code: 'TYPE-A · 晨间秩序守护者',
      title: '从容早餐少数派',
      percentile: '你击败了全国约 45.4% 的高校学生',
      desc: '在快节奏校园运转里，你依然保住了属于清晨的松弛感。记得检查餐盘是否集齐了「谷薯 + 蛋白 + 蔬果」三类以上食物，迈过 44.8% 的营养达标线！'
    };
  }
  if (wake === 'rush' && freq !== 'rare') {
    return {
      code: 'TYPE-B · 早八边走边啃派',
      title: '15 分钟极限速食样本',
      percentile: '与全国 81%「早餐耗时 ≤15 分钟」的人群同频',
      desc: '你在「准点进教室」和「不饿肚子」之间走钢丝：便利店包子、桌面囤货面包是你的战友。吃上了，但往往落入 55.3% 的单一高碳水区间。'
    };
  }
  if (wake === 'noon') {
    return {
      code: 'TYPE-C · 周末支撑瓦解派',
      title: '被早八驯化的作息钟摆',
      percentile: '精准映射「工作日 81.6% → 周末 70.3%」反差曲线',
      desc: '有早八时靠外部硬性打卡顺带吃一口，没早八时直接把早饭睡过去——当外部齿轮松开，内生的早餐生活节奏也随之休眠。'
    };
  }
  return {
    code: 'TYPE-D · 时间赤字承压者',
    title: '空腹冲刺的早八特种兵',
    percentile: '身处全国 35% 居民与 45.4% 大学生的缺席阵营',
    desc: '你一定属于知晓不吃早餐危害的那 96%，却在 20 分钟窗口 vs 29 分钟动线的无解算术题里，把「吃饭」让渡给了绩效与准点率。'
  };
}

export default function ClosingResonanceAndMindmap({
  pullQuote,
  mindMap,
  references,
  posters,
  meta,
  onJump,
  onOpenPoster
}) {
  const [wakeChoice, setWakeChoice] = useState('rush');
  const [freqChoice, setFreqChoice] = useState('sometimes');
  const [openBranchIdx, setOpenBranchIdx] = useState(0);
  const [refsOpen, setRefsOpen] = useState(false);

  const persona = getPersona(wakeChoice, freqChoice);

  return (
    <div className="space-y-12 mt-10">
      {/* 升华金句海报卡 */}
      <RevealBlock>
        <div
          className="stamp-card rounded-3xl p-6 sm:p-10 relative overflow-hidden"
          style={{ backgroundColor: 'var(--bg-elevated)' }}
        >
          <Quote
            className="w-16 h-16 absolute -top-2 -left-2 opacity-12"
            style={{ color: 'var(--accent-red)' }}
          />
          <blockquote className="relative z-10 font-editorial text-xl sm:text-3xl font-black leading-relaxed text-center max-w-3xl mx-auto">
            “{pullQuote}”
          </blockquote>
          <div className="mt-4 text-center text-xs font-bold tracking-widest uppercase" style={{ color: 'var(--accent-red)' }}>
            —— {meta.journalName} · 结语
          </div>
        </div>
      </RevealBlock>

      {/* 互动测试：你的早晨属于哪一派？（生成专属纪念票根） */}
      <RevealBlock>
        <div className="editorial-card rounded-3xl p-5 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase mb-1.5" style={{ color: 'var(--accent-amber)' }}>
            <Ticket className="w-4 h-4" />
            <span>读者共鸣实验室 · 生成你的晨间观察票根</span>
          </div>
          <h3 className="font-editorial text-2xl font-black mb-5">
            在这份早餐数据账本里，你处在哪一格？
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-6 space-y-5">
              <div>
                <div className="text-xs font-bold mb-2" style={{ color: 'var(--ink-secondary)' }}>
                  1. 你的日常起床节奏更接近：
                </div>
                <div className="flex flex-wrap gap-2">
                  {WAKE_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setWakeChoice(opt.id)}
                      className="px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer transition-all"
                      style={{
                        backgroundColor: wakeChoice === opt.id ? 'var(--ink-primary)' : 'var(--bg-paper)',
                        color: wakeChoice === opt.id ? 'var(--bg-card)' : 'var(--ink-primary)',
                        borderColor: wakeChoice === opt.id ? 'var(--ink-primary)' : 'var(--border-ink)'
                      }}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-bold mb-2" style={{ color: 'var(--ink-secondary)' }}>
                  2. 过去一周你吃早餐的频率：
                </div>
                <div className="flex flex-wrap gap-2">
                  {FREQ_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setFreqChoice(opt.id)}
                      className="px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer transition-all"
                      style={{
                        backgroundColor: freqChoice === opt.id ? 'var(--accent-red)' : 'var(--bg-paper)',
                        color: freqChoice === opt.id ? '#fff' : 'var(--ink-primary)',
                        borderColor: freqChoice === opt.id ? 'var(--accent-red)' : 'var(--border-ink)'
                      }}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 动态票根结果卡 */}
            <div className="lg:col-span-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${wakeChoice}-${freqChoice}`}
                  initial={{ opacity: 0, rotateX: -12, y: 10 }}
                  animate={{ opacity: 1, rotateX: 0, y: 0 }}
                  exit={{ opacity: 0, rotateX: 10, y: -8 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                  className="h-full stamp-card rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden"
                  style={{ backgroundColor: 'var(--bg-paper)' }}
                >
                  <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-dashed" style={{ borderColor: 'var(--border-strong)' }}>
                    <span className="font-display-en text-[11px] font-bold tracking-wider" style={{ color: 'var(--accent-red)' }}>
                      {persona.code}
                    </span>
                    <span className="text-[11px] font-bold" style={{ color: 'var(--ink-muted)' }}>
                      NO. 0740-0800
                    </span>
                  </div>

                  <div className="my-3">
                    <h4 className="font-editorial text-2xl font-black">{persona.title}</h4>
                    <div
                      className="inline-block mt-1.5 px-2.5 py-0.5 rounded text-xs font-bold"
                      style={{ backgroundColor: 'var(--accent-amber-soft)', color: 'var(--accent-amber)' }}
                    >
                      {persona.percentile}
                    </div>
                    <p className="text-xs sm:text-sm mt-3 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                      {persona.desc}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-dashed text-[10px] flex justify-between" style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-muted)' }}>
                    <span>早餐观察情报 · 青年时间贫困档案</span>
                    <span>2026.12 HUST</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </RevealBlock>

      {/* 交互式叙事思维导图（还原汇报 PPT 第 4 页） */}
      <RevealBlock>
        <div className="editorial-card rounded-3xl p-5 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase mb-1" style={{ color: 'var(--accent-blue)' }}>
                <GitBranch className="w-4 h-4" />
                <span>报道逻辑全景 · 交互式思维导图</span>
              </div>
              <h3 className="font-editorial text-xl sm:text-2xl font-black">
                {mindMap.root}
              </h3>
            </div>
            <span className="text-xs" style={{ color: 'var(--ink-muted)' }}>
              点击分支节点展开论据或定位至对应章节
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {mindMap.branches.map((branch, idx) => {
              const isOpen = openBranchIdx === idx;
              return (
                <motion.div
                  key={branch.title}
                  layout
                  onClick={() => setOpenBranchIdx(isOpen ? -1 : idx)}
                  className="p-4 sm:p-5 rounded-2xl border-2 cursor-pointer transition-colors"
                  style={{
                    backgroundColor: isOpen ? 'var(--bg-paper)' : 'var(--bg-card)',
                    borderColor: isOpen ? branch.color : 'var(--border-ink)'
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-3 h-3 rounded-full shrink-0"
                        style={{ backgroundColor: branch.color }}
                      />
                      <h4 className="font-editorial font-black text-base sm:text-lg">
                        {branch.title}
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onJump(branch.targetId);
                      }}
                      className="inline-flex items-center gap-0.5 px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer"
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        color: branch.color
                      }}
                    >
                      跳至章节
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  </div>

                  <ul className="mt-3 space-y-2 pl-5 border-l-2" style={{ borderColor: `${branch.color}55` }}>
                    {branch.children.map((child, cIdx) => (
                      <li key={cIdx} className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                        {child}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </RevealBlock>

      {/* 小组 4 张原版手绘海报缩略画廊 */}
      <RevealBlock>
        <div className="editorial-card rounded-3xl p-5 sm:p-8">
          <div className="flex items-center justify-between gap-2 mb-5">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase mb-1" style={{ color: 'var(--accent-red)' }}>
                <ImageIcon className="w-4 h-4" />
                <span>视觉档案 ·《早餐观察情报》四张核心手绘原图</span>
              </div>
              <h3 className="font-editorial text-xl sm:text-2xl font-black">
                点击任意海报开启高清灯箱审阅
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-5">
            {posters.map((poster, idx) => (
              <motion.button
                key={poster.img}
                type="button"
                whileHover={{ y: -6, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onOpenPoster(idx)}
                className="group text-left rounded-2xl overflow-hidden border-2 cursor-pointer transition-shadow hover:shadow-xl"
                style={{
                  backgroundColor: 'var(--bg-paper)',
                  borderColor: 'var(--border-ink)'
                }}
              >
                <div className="aspect-[3/4] overflow-hidden bg-stone-200">
                  <img
                    src={poster.img}
                    alt={poster.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-3">
                  <div className="text-[10px] font-bold" style={{ color: 'var(--accent-red)' }}>
                    VOL.02 · 核心图 0{idx + 1}
                  </div>
                  <div className="font-editorial text-xs sm:text-sm font-bold truncate mt-0.5">
                    {poster.shortTitle}
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </RevealBlock>

      {/* 参考文献及数据源折叠抽屉（完整收录 PPT 第 5 页全部文献） */}
      <RevealBlock>
        <div className="editorial-card rounded-3xl overflow-hidden">
          <button
            type="button"
            onClick={() => setRefsOpen((o) => !o)}
            className="w-full p-5 sm:p-7 flex items-center justify-between gap-4 text-left cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--ink-primary)' }}
              >
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-editorial text-lg sm:text-xl font-black">
                  参考文献及数据源说明（共 {references.length} 项权威报告与学术调查）
                </h3>
                <p className="text-xs mt-0.5" style={{ color: 'var(--ink-muted)' }}>
                  点击{refsOpen ? '收起' : '展开'}完整学术引用列表与统计口径依据
                </p>
              </div>
            </div>
            <motion.div animate={{ rotate: refsOpen ? 180 : 0 }} transition={{ duration: 0.25 }}>
              <ChevronDown className="w-5 h-5" />
            </motion.div>
          </button>

          <AnimatePresence initial={false}>
            {refsOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="px-5 sm:px-7 pb-7 pt-2 border-t" style={{ borderColor: 'var(--border-ink)' }}>
                  <ol className="space-y-2.5 text-xs sm:text-sm leading-relaxed list-decimal pl-5" style={{ color: 'var(--ink-secondary)' }}>
                    {references.map((refItem, idx) => (
                      <li key={idx} className="pl-1">
                        {refItem}
                      </li>
                    ))}
                  </ol>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </RevealBlock>

      {/* 页脚署名 Colophon */}
      <footer className="pt-8 pb-24 border-t text-center space-y-2" style={{ borderColor: 'var(--border-strong)' }}>
        <div className="font-editorial text-base font-black tracking-widest">
          {meta.journalName} · {meta.titleQuestion}{meta.titleMain}
        </div>
        <div className="text-xs font-semibold" style={{ color: 'var(--ink-secondary)' }}>
          {meta.affiliation} · {meta.groupLabel}：{meta.authors.join(' ｜ ')}
        </div>
        <div className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
          数据可视化与交互叙事网页 · 托管于 GitHub Pages
        </div>
      </footer>
    </div>
  );
}
