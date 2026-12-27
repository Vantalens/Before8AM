import React from 'react';

/**
 * 8 款定制复古报刊手绘风 SVG 早餐插画（支持动态热气动画与高分屏无损缩放）
 */
export default function BreakfastIllustration({ id, className = 'w-24 h-24' }) {
  switch (id) {
    case 'hot-dry-noodles':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          {/* 热气 */}
          <path d="M42 26 C39 19, 46 15, 43 8" stroke="#C83E2B" strokeWidth="2" strokeLinecap="round" className="steam-path-1" opacity="0.5" />
          <path d="M60 23 C57 16, 64 12, 61 5" stroke="#D97724" strokeWidth="2" strokeLinecap="round" className="steam-path-2" opacity="0.5" />
          <path d="M78 27 C75 20, 82 16, 79 9" stroke="#C83E2B" strokeWidth="2" strokeLinecap="round" className="steam-path-3" opacity="0.5" />
          {/* 纸碗底座与碗身 */}
          <ellipse cx="60" cy="96" rx="34" ry="8" fill="rgba(43,33,22,0.12)" />
          <path d="M22 56 C24 84, 38 94, 60 94 C82 94, 96 84, 98 56 Z" fill="#F5E6CC" stroke="#3B2A1A" strokeWidth="2.5" />
          <path d="M26 67 H94" stroke="#C83E2B" strokeWidth="3" strokeDasharray="6 4" />
          <ellipse cx="60" cy="56" rx="38" ry="15" fill="#FDF7EC" stroke="#3B2A1A" strokeWidth="2.5" />
          {/* 芝麻酱热干面面条 */}
          <ellipse cx="60" cy="56" rx="32" ry="11" fill="#D99B52" />
          <path d="M35 55 Q48 47, 62 55 T86 54" stroke="#8C4A19" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M38 59 Q52 51, 66 59 T84 58" stroke="#A65A20" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M44 52 Q58 46, 74 52" stroke="#733910" strokeWidth="4" strokeLinecap="round" />
          {/* 酸豆角与葱花点缀 */}
          <circle cx="50" cy="53" r="2.2" fill="#3F6E4D" />
          <circle cx="64" cy="57" r="2.4" fill="#3F6E4D" />
          <circle cx="71" cy="52" r="2" fill="#3F6E4D" />
          <circle cx="56" cy="58" r="2" fill="#C83E2B" />
          {/* 筷子 */}
          <line x1="54" y1="45" x2="105" y2="24" stroke="#5A381E" strokeWidth="3" strokeLinecap="round" />
          <line x1="58" y1="49" x2="107" y2="31" stroke="#7A4E2D" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'steamed-buns':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          <path d="M46 24 C44 17, 50 13, 48 7" stroke="#D97724" strokeWidth="2" strokeLinecap="round" className="steam-path-1" opacity="0.5" />
          <path d="M72 22 C70 15, 76 11, 74 5" stroke="#D97724" strokeWidth="2" strokeLinecap="round" className="steam-path-2" opacity="0.5" />
          <ellipse cx="60" cy="96" rx="40" ry="9" fill="rgba(43,33,22,0.12)" />
          {/* 竹蒸笼 */}
          <path d="M18 56 V76 C18 87, 37 94, 60 94 C83 94, 102 87, 102 76 V56" fill="#D8B37E" stroke="#3B2A1A" strokeWidth="2.5" />
          <path d="M18 67 C18 78, 37 85, 60 85 C83 85, 102 78, 102 67" stroke="#8F6836" strokeWidth="2" />
          <ellipse cx="60" cy="56" rx="42" ry="17" fill="#C49A62" stroke="#3B2A1A" strokeWidth="2.5" />
          <ellipse cx="60" cy="58" rx="37" ry="13" fill="#EFE2C8" />
          {/* 三个小笼包 */}
          {[
            { cx: 45, cy: 54 },
            { cx: 74, cy: 54 },
            { cx: 60, cy: 63 }
          ].map((b, i) => (
            <g key={i}>
              <path
                d={`M${b.cx - 13} ${b.cy + 3} C${b.cx - 13} ${b.cy - 8}, ${b.cx - 4} ${b.cy - 12}, ${b.cx} ${b.cy - 14} C${b.cx + 4} ${b.cy - 12}, ${b.cx + 13} ${b.cy - 8}, ${b.cx + 13} ${b.cy + 3} C${b.cx + 13} ${b.cy + 8}, ${b.cx - 13} ${b.cy + 8}, ${b.cx - 13} ${b.cy + 3}Z`}
                fill="#FFFDF8"
                stroke="#3B2A1A"
                strokeWidth="2.2"
              />
              <path d={`M${b.cx} ${b.cy - 13} L${b.cx - 4} ${b.cy - 6}`} stroke="#C7B69C" strokeWidth="1.5" strokeLinecap="round" />
              <path d={`M${b.cx} ${b.cy - 13} L${b.cx + 4} ${b.cy - 6}`} stroke="#C7B69C" strokeWidth="1.5" strokeLinecap="round" />
              <path d={`M${b.cx} ${b.cy - 13} L${b.cx} ${b.cy - 5}`} stroke="#C7B69C" strokeWidth="1.5" strokeLinecap="round" />
            </g>
          ))}
        </svg>
      );

    case 'youtiao-soy':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          <path d="M40 34 C38 27, 44 22, 41 15" stroke="#2E5E7A" strokeWidth="2" strokeLinecap="round" className="steam-path-1" opacity="0.45" />
          <ellipse cx="46" cy="95" rx="28" ry="7" fill="rgba(43,33,22,0.12)" />
          {/* 炸油条双股 */}
          <g transform="rotate(-24 82 58)">
            <rect x="70" y="18" width="12" height="76" rx="6" fill="#D98328" stroke="#3B2A1A" strokeWidth="2.3" />
            <rect x="80" y="20" width="12" height="76" rx="6" fill="#E89C3E" stroke="#3B2A1A" strokeWidth="2.3" />
            <line x1="81" y1="28" x2="81" y2="86" stroke="#9C5311" strokeWidth="1.8" strokeDasharray="5 4" />
          </g>
          {/* 热豆浆瓷碗 */}
          <path d="M18 62 C20 84, 31 92, 46 92 C61 92, 72 84, 74 62 Z" fill="#FAF3E3" stroke="#3B2A1A" strokeWidth="2.4" />
          <path d="M21 71 H71" stroke="#2E5E7A" strokeWidth="2.5" />
          <ellipse cx="46" cy="62" rx="28" ry="10" fill="#FFFDF7" stroke="#3B2A1A" strokeWidth="2.4" />
          <ellipse cx="46" cy="63" rx="23" ry="7" fill="#F3E7C9" />
        </svg>
      );

    case 'toast-egg':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          <ellipse cx="60" cy="95" rx="40" ry="9" fill="rgba(43,33,22,0.11)" />
          {/* 蓝边餐盘 */}
          <ellipse cx="60" cy="68" rx="44" ry="26" fill="#DCE8EE" stroke="#3B2A1A" strokeWidth="2.4" />
          <ellipse cx="60" cy="68" rx="35" ry="20" fill="#F8FAFC" stroke="#2E5E7A" strokeWidth="1.6" />
          {/* 厚切烘烤吐司 */}
          <path
            d="M34 46 C31 39, 41 34, 52 37 C57 34, 65 34, 70 37 C81 34, 89 40, 85 48 L82 78 C82 82, 78 84, 74 84 H44 C40 84, 37 82, 37 78 Z"
            fill="#C97D32"
            stroke="#3B2A1A"
            strokeWidth="2.4"
          />
          <path
            d="M39 48 C37 43, 44 39, 53 41 C57 39, 64 39, 68 41 C76 39, 82 43, 79 49 L77 75 H42 Z"
            fill="#F5DFB8"
          />
          {/* 太阳煎蛋 */}
          <path
            d="M46 58 C44 50, 54 45, 63 47 C72 48, 78 55, 75 64 C73 72, 62 76, 53 73 C45 71, 47 64, 46 58Z"
            fill="#FFFFFF"
            stroke="#3B2A1A"
            strokeWidth="2"
          />
          <circle cx="61" cy="60" r="8.5" fill="#F09426" stroke="#3B2A1A" strokeWidth="1.8" />
          <circle cx="58.5" cy="57.5" r="2.3" fill="#FFE3A8" />
        </svg>
      );

    case 'croissant-coffee':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          <ellipse cx="62" cy="96" rx="38" ry="8" fill="rgba(43,33,22,0.12)" />
          {/* 冰美式咖啡杯 */}
          <path d="M64 36 H98 L93 86 C92.5 89, 90 91, 87 91 H75 C72 91, 69.5 89, 69 86 Z" fill="#F7EFE2" stroke="#3B2A1A" strokeWidth="2.3" />
          <path d="M67 50 H95 L92 84 H70 Z" fill="#4A2E1B" />
          {/* 冰块与吸管 */}
          <rect x="73" y="54" width="7" height="7" rx="1.5" fill="#D7C0A9" opacity="0.65" />
          <rect x="82" y="58" width="7" height="7" rx="1.5" fill="#D7C0A9" opacity="0.55" />
          <path d="M61 36 H101" stroke="#3B2A1A" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M83 36 L90 16" stroke="#C83E2B" strokeWidth="3" strokeLinecap="round" />
          {/* 黄油可颂 */}
          <path
            d="M18 76 C16 64, 26 52, 42 52 C58 52, 68 64, 66 76 C64 82, 57 83, 53 77 C48 73, 36 73, 31 77 C27 83, 20 82, 18 76Z"
            fill="#DF8B32"
            stroke="#3B2A1A"
            strokeWidth="2.4"
          />
          <path d="M31 55 C33 64, 33 70, 31 76" stroke="#8C4B12" strokeWidth="2" strokeLinecap="round" />
          <path d="M53 55 C51 64, 51 70, 53 76" stroke="#8C4B12" strokeWidth="2" strokeLinecap="round" />
          <path d="M42 52 V74" stroke="#8C4B12" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'onigiri':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          <ellipse cx="60" cy="96" rx="34" ry="7" fill="rgba(43,33,22,0.12)" />
          {/* 便利店三角饭团 */}
          <path
            d="M60 24 C66 24, 96 72, 92 82 C88 90, 32 90, 28 82 C24 72, 54 24, 60 24Z"
            fill="#FFFDF9"
            stroke="#3B2A1A"
            strokeWidth="2.6"
          />
          {/* 米粒纹理与芝麻 */}
          <circle cx="55" cy="44" r="1.5" fill="#1C1713" />
          <circle cx="64" cy="48" r="1.5" fill="#D97724" />
          <circle cx="50" cy="54" r="1.5" fill="#D97724" />
          <circle cx="69" cy="56" r="1.5" fill="#1C1713" />
          <circle cx="59" cy="38" r="1.5" fill="#3F6E4D" />
          {/* 海苔包裹 */}
          <path d="M44 62 H76 L79 88 H41 Z" fill="#243028" stroke="#1C1713" strokeWidth="2.2" />
          {/* 便利店红线撕条 */}
          <path d="M60 23 V62" stroke="#C83E2B" strokeWidth="2" strokeDasharray="3 3" />
          <rect x="54" y="17" width="12" height="7" rx="2" fill="#C83E2B" />
        </svg>
      );

    case 'milk-oats':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          <ellipse cx="60" cy="96" rx="38" ry="8" fill="rgba(43,33,22,0.12)" />
          {/* 玻璃牛奶瓶 */}
          <path
            d="M72 24 H90 L88 34 L95 46 V86 C95 89, 92 91, 89 91 H73 C70 91, 67 89, 67 86 V46 L74 34 Z"
            fill="#EEF5F9"
            stroke="#3B2A1A"
            strokeWidth="2.3"
          />
          <rect x="70" y="50" width="22" height="37" rx="3" fill="#FFFFFF" />
          <rect x="70" y="20" width="22" height="5" rx="2" fill="#2E5E7A" stroke="#3B2A1A" strokeWidth="1.8" />
          {/* 坚果燕麦碗 */}
          <path d="M16 64 C18 83, 29 92, 46 92 C63 92, 74 83, 76 64 Z" fill="#D97724" stroke="#3B2A1A" strokeWidth="2.4" />
          <ellipse cx="46" cy="64" rx="30" ry="10" fill="#FAF0DC" stroke="#3B2A1A" strokeWidth="2.3" />
          <circle cx="37" cy="63" r="3.5" fill="#C83E2B" />
          <circle cx="48" cy="65" r="3.2" fill="#8C5327" />
          <circle cx="57" cy="62" r="3" fill="#3F6E4D" />
          <circle cx="43" cy="60" r="2.5" fill="#D99B52" />
        </svg>
      );

    case 'fruit-salad':
    default:
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          <ellipse cx="60" cy="96" rx="36" ry="8" fill="rgba(43,33,22,0.12)" />
          {/* 鲜果沙拉碗 */}
          <path d="M20 58 C23 82, 37 92, 60 92 C83 92, 97 82, 100 58 Z" fill="#FDF9F0" stroke="#3B2A1A" strokeWidth="2.4" />
          <ellipse cx="60" cy="58" rx="40" ry="13" fill="#E8F2E6" stroke="#3B2A1A" strokeWidth="2.3" />
          {/* 绿叶蔬果 */}
          <path d="M32 56 C30 44, 44 40, 50 51 C55 41, 70 42, 69 54" fill="#4E8A5E" stroke="#284A31" strokeWidth="2" />
          <path d="M58 56 C62 44, 79 43, 84 55" fill="#6BB07B" stroke="#284A31" strokeWidth="2" />
          {/* 圣女果与苹果片 */}
          <circle cx="45" cy="58" r="7" fill="#D64531" stroke="#3B2A1A" strokeWidth="2" />
          <circle cx="43" cy="56" r="1.8" fill="#FFD4CC" />
          <circle cx="73" cy="59" r="6.5" fill="#D64531" stroke="#3B2A1A" strokeWidth="2" />
          <path d="M53 63 C53 54, 67 54, 67 63 Z" fill="#F4C44E" stroke="#3B2A1A" strokeWidth="2" />
        </svg>
      );
  }
}
