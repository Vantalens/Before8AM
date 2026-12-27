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

const STYLE_OPTIONS = [
  { id: 'canteen', label: '食堂坐下吃热食' },
  { id: 'grab', label: '便利店/囤面包边走边啃' },
  { id: 'coffee', label: '冰美式或空腹硬扛' }
];

function getPersona(wake, freq, style) {
  if (freq === 'daily' && wake === 'early') {
    return {
      code: 'TYPE-A · 晨间秩序守护者',
      title: '从容早餐少数派',
      percentile: '击败全国约 45.4% 的高校学生',
      desc:
        style === 'canteen'
          ? '在快节奏校园运转里，你不仅起得早，还保住了坐下吃口热饭的松弛感。记得检查餐盘是否集齐三类以上食物，迈过 44.8% 营养达标线！'
          : '你保持着极高频率的早餐习惯，但偶尔仍需向便携速食妥协。加一份圣女果或牛奶即可轻松跨过膳食多样性及格线。'
    };
  }
  if (wake === 'rush' && freq !== 'rare') {
    return {
      code: 'TYPE-B · 早八边走边啃派',
      title: '15 分钟极限速食样本',
      percentile: '与全国 81%「早餐耗时 ≤15 分钟」人群同频',
      desc: '你在「准点进教室」与「不饿肚子」之间走钢丝：便利店包子、桌面囤面包是你的晨间战友——吃上了，但往往落入 55.3% 的单一高碳水区间。'
    };
  }
  if (wake === 'noon') {
    return {
      code: 'TYPE-C · 周末支撑瓦解派',
      title: '被早八驯化的作息钟摆',
      percentile: '映射「工作日 81.6% → 周末 70.3%」反差曲线',
      desc: '有早八时靠外部硬性规定顺带吃一口，没早八时直接把早饭睡过去——当外部打卡齿轮松开，内生的早餐生活节奏也随之休眠。'
    };
  }
  return {
    code: 'TYPE-D · 时间赤字承压者',
    title: '空腹冲刺的早八特种兵',
    percentile: '身处全国 35% 居民与 45.4% 大学生的缺席阵营',
    desc:
      style === 'coffee'
        ? '靠冰美式续命对抗睡眠赤字。你一定属于知晓不吃早餐危害的那 96%，却在无解的 20 分钟窗口里把「吃饭」让渡给了准点率。'
        : '你一定属于知晓危害的那 96%，却在 20 分钟窗口 vs 29 分钟动线的算术题里，把早餐当成了最先被抛弃的时间成本。'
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
  const [styleChoice, setStyleChoice] = useState('grab');
  const [refsOpen, setRefsOpen] = useState(false);

  const persona = getPersona(wakeChoice, freqChoice, styleChoice);

  return (
    <div className="space-y-10 mt-7">
      {/* 升华金句海报卡 */}
      <RevealBlock>
        <div
          className="stamp-card rounded-3xl p-6 sm:p-9 relative overflow-hidden"
          style={{ backgroundColor: 'var(--bg-elevated)' }}
        >
          <Quote
            className="w-14 h-14 absolute -top-1 -left-1 opacity-12"
            style={{ color: 'var(--accent-red)' }}
          />
          <blockquote className="relative z-10 font-editorial text-lg sm:text-2xl lg:text-[1.7rem] font-black leading-relaxed text-center max-w-3xl mx-auto">
            “{pullQuote}”
          </blockquote>
          <div
            className="mt-3 text-center text-xs font-bold tracking-widest uppercase"
            style={{ color: 'var(--accent-red)' }}
          >
            —— {meta.journalName} · 结语
          </div>
        </div>
      </RevealBlock>

      {/* 互动测试：左右双栏严格等高对齐 */}
      <RevealBlock>
        <div className="editorial-card rounded-3xl p-5 sm:p-7">
          <div
            className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase mb-1"
            style={{ color: 'var(--accent-amber)' }}
          >
            <Ticket className="w-4 h-4" />
            <span>读者共鸣实验室 · 生成你的晨间观察票根</span>
          </div>
          <h3 className="font-editorial text-xl sm:text-2xl font-black mb-5">
            在这份早餐数据账本里，你处在哪一格？
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* 左侧 3 题选择面板（与右侧票根等高） */}
            <div
              className="lg:col-span-6 p-4 sm:p-5 rounded-2xl border flex flex-col justify-between gap-4"
              style={{ backgroundColor: 'var(--bg-paper)', borderColor: 'var(--border-ink)' }}
            >
              <div>
                <div className="text-xs font-bold mb-2" style={{ color: 'var(--ink-secondary)' }}>
                  1. 你的日常起床节奏：
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {WAKE_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setWakeChoice(opt.id)}
                      className="px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer transition-all"
                      style={{
                        backgroundColor:
                          wakeChoice === opt.id ? 'var(--ink-primary)' : 'var(--bg-card)',
                        color: wakeChoice === opt.id ? 'var(--bg-card)' : 'var(--ink-primary)',
                        borderColor:
                          wakeChoice === opt.id ? 'var(--ink-primary)' : 'var(--border-ink)'
                      }}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-bold mb-2" style={{ color: 'var(--ink-secondary)' }}>
                  2. 过去一周吃早餐的频率：
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {FREQ_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setFreqChoice(opt.id)}
                      className="px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer transition-all"
                      style={{
                        backgroundColor:
                          freqChoice === opt.id ? 'var(--accent-red)' : 'var(--bg-card)',
                        color: freqChoice === opt.id ? '#fff' : 'var(--ink-primary)',
                        borderColor:
                          freqChoice === opt.id ? 'var(--accent-red)' : 'var(--border-ink)'
                      }}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-bold mb-2" style={{ color: 'var(--ink-secondary)' }}>
                  3. 赶早八时最常采取的策略：
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {STYLE_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setStyleChoice(opt.id)}
                      className="px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer transition-all"
                      style={{
                        backgroundColor:
                          styleChoice === opt.id ? 'var(--accent-blue)' : 'var(--bg-card)',
                        color: styleChoice === opt.id ? '#fff' : 'var(--ink-primary)',
                        borderColor:
                          styleChoice === opt.id ? 'var(--accent-blue)' : 'var(--border-ink)'
                      }}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 右侧动态票根结果卡 */}
            <div className="lg:col-span-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${wakeChoice}-${freqChoice}-${styleChoice}`}
                  initial={{ opacity: 0, rotateX: -10, y: 8 }}
                  animate={{ opacity: 1, rotateX: 0, y: 0 }}
                  exit={{ opacity: 0, rotateX: 8, y: -6 }}
                  transition={{ type: 'spring', stiffness: 340, damping: 26 }}
                  className="h-full stamp-card rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden"
                  style={{ backgroundColor: 'var(--bg-paper)' }}
                >
                  <div
                    className="flex items-center justify-between gap-2 pb-2.5 border-b border-dashed"
                    style={{ borderColor: 'var(--border-strong)' }}
                  >
                    <span
                      className="font-display-en text-[11px] font-bold tracking-wider"
                      style={{ color: 'var(--accent-red)' }}
                    >
                      {persona.code}
                    </span>
                    <span className="text-[11px] font-bold" style={{ color: 'var(--ink-muted)' }}>
                      TICKET #0740
                    </span>
                  </div>

                  <div className="my-auto py-3">
                    <h4 className="font-editorial text-2xl font-black">{persona.title}</h4>
                    <div
                      className="inline-block mt-1.5 px-2.5 py-0.5 rounded text-xs font-bold"
                      style={{
                        backgroundColor: 'var(--accent-amber-soft)',
                        color: 'var(--accent-amber)'
                      }}
                    >
                      {persona.percentile}
                    </div>
                    <p
                      className="text-xs sm:text-[13.5px] mt-3 leading-relaxed"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {persona.desc}
                    </p>
                  </div>

                  <div
                    className="pt-2.5 border-t border-dashed text-[10.5px] flex justify-between"
                    style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-muted)' }}
                  >
                    <span>早餐观察情报 · 青年时间贫困个人回执</span>
                    <span>2026.12 HUST</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </RevealBlock>

      {/* 具有中心根节点与视觉树状连线层次的交互式思维导图（还原汇报 PPT 第 4 页） */}
      <RevealBlock>
        <div className="editorial-card rounded-3xl p-5 sm:p-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <div>
              <div
                className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase mb-1"
                style={{ color: 'var(--accent-blue)' }}
              >
                <GitBranch className="w-4 h-4" />
                <span>报道逻辑全景 · 叙事结构思维导图</span>
              </div>
              <h3 className="font-editorial text-xl sm:text-2xl font-black">
                一张导图看懂「青年时间贫困」论证脉络
              </h3>
            </div>
            <span className="text-xs" style={{ color: 'var(--ink-muted)' }}>
              点击右上角标签可直达对应章节
            </span>
          </div>

          {/* 顶部中心总论点根节点 + 树状分叉连线 */}
          <div className="flex flex-col items-center">
            <div
              className="px-6 py-3 rounded-2xl font-editorial text-base sm:text-lg font-black text-white shadow-md text-center"
              style={{ backgroundColor: 'var(--accent-blue)' }}
            >
              核心命题：{mindMap.root}
            </div>

            {/* 桌面端树状连接线 */}
            <div className="hidden lg:flex flex-col items-center w-full">
              <div className="w-0.5 h-5" style={{ backgroundColor: 'var(--border-strong)' }} />
              <div className="w-[76%] h-0.5" style={{ backgroundColor: 'var(--border-strong)' }} />
              <div className="w-[76%] flex justify-between">
                {[0, 1, 2, 3].map((n) => (
                  <div
                    key={n}
                    className="w-0.5 h-4"
                    style={{ backgroundColor: 'var(--border-strong)' }}
                  />
                ))}
              </div>
            </div>
            <div
              className="lg:hidden w-0.5 h-4"
              style={{ backgroundColor: 'var(--border-strong)' }}
            />
          </div>

          {/* 四个等高对齐的分支节点列（拆分序号眉标与主标题，杜绝词中断行） */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-fr gap-3.5">
            {mindMap.branches.map((branch) => {
              const parts = branch.title.split(' · ');
              const eyebrow = parts.length > 1 ? parts[0] : '';
              const mainHeading = parts.length > 1 ? parts.slice(1).join(' · ') : branch.title;
              return (
                <div
                  key={branch.title}
                  className="p-4 rounded-2xl border-t-4 border flex flex-col justify-between"
                  style={{
                    backgroundColor: 'var(--bg-paper)',
                    borderColor: 'var(--border-ink)',
                    borderTopColor: branch.color
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span
                        className="text-[11px] font-extrabold tracking-wider"
                        style={{ color: branch.color }}
                      >
                        {eyebrow}
                      </span>
                      <button
                        type="button"
                        onClick={() => onJump(branch.targetId)}
                        className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[10.5px] font-bold shrink-0 cursor-pointer"
                        style={{
                          backgroundColor: 'var(--bg-elevated)',
                          color: branch.color
                        }}
                      >
                        定位
                        <ArrowUpRight className="w-2.5 h-2.5" />
                      </button>
                    </div>

                    <h4 className="font-editorial font-black text-[15px] leading-snug mb-2.5 whitespace-nowrap">
                      {mainHeading}
                    </h4>

                    <ul className="space-y-2">
                      {branch.children.map((child, cIdx) => (
                        <li
                          key={cIdx}
                          className="text-xs leading-relaxed pl-2.5 border-l-2"
                          style={{
                            color: 'var(--ink-secondary)',
                            borderColor: `${branch.color}66`
                          }}
                        >
                          {child}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </RevealBlock>

      {/* 小组 4 张原版手绘海报缩略画廊 */}
      <RevealBlock>
        <div className="editorial-card rounded-3xl p-5 sm:p-7">
          <div className="mb-4">
            <div
              className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase mb-1"
              style={{ color: 'var(--accent-red)' }}
            >
              <ImageIcon className="w-4 h-4" />
              <span>视觉档案 ·《早餐观察情报》四张核心手绘原图</span>
            </div>
            <h3 className="font-editorial text-xl sm:text-2xl font-black">
              点击任意海报开启高清缩放灯箱
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-4">
            {posters.map((poster, idx) => (
              <motion.button
                key={poster.img}
                type="button"
                whileHover={{ y: -5, scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onOpenPoster(idx)}
                className="group text-left rounded-2xl overflow-hidden border cursor-pointer transition-shadow hover:shadow-xl"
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

      {/* 参考文献及数据源折叠抽屉 */}
      <RevealBlock>
        <div className="editorial-card rounded-3xl overflow-hidden">
          <button
            type="button"
            onClick={() => setRefsOpen((o) => !o)}
            className="w-full p-5 sm:p-6 flex items-center justify-between gap-4 text-left cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--ink-primary)' }}
              >
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-editorial text-base sm:text-lg font-black">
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
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div
                  className="px-5 sm:px-6 pb-6 pt-3 border-t"
                  style={{ borderColor: 'var(--border-ink)' }}
                >
                  <ol
                    className="space-y-2 text-xs sm:text-[13.5px] leading-relaxed list-decimal pl-5"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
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
      <footer
        className="pt-8 pb-12 border-t text-center space-y-1.5"
        style={{ borderColor: 'var(--border-strong)' }}
      >
        <div className="font-editorial text-base font-black tracking-widest">
          {meta.journalName} · {meta.titleQuestion}
          {meta.titleMain}
        </div>
        <div className="text-xs font-semibold" style={{ color: 'var(--ink-secondary)' }}>
          {meta.affiliation} · {meta.groupLabel}：{meta.authors.join(' ｜ ')}
        </div>
        <div className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
          数据可视化与交互叙事特稿 · 托管于 GitHub Pages
        </div>
      </footer>
    </div>
  );
}
