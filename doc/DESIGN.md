# 英语练习应用 - UI/UX 设计文档

## 1. 设计理念

- **极简主义**：界面元素克制，让小白用户零学习成本，打开即用
- **清新自然**：以柔和的蓝绿色为主调，营造轻松愉悦的学习氛围
- **移动端优先**：所有页面以手机屏幕为基准设计，向上适配平板和桌面端
- **聚焦内容**：练习内容（单词/句子）始终是视觉焦点，辅助元素退居其后
- **即时反馈**：每个操作都有清晰的视觉反馈，增强学习的成就感

---

## 2. 配色方案

### 主色系

| 用途 | 色值 | Tailwind | 说明 |
|------|------|----------|------|
| 主色 Primary | `#6366F1` | `indigo-500` | 主按钮、强调元素、激活态 |
| 主色悬浮 | `#4F46E5` | `indigo-600` | 主按钮 hover 状态 |
| 主色浅 | `#EEF2FF` | `indigo-50` | 主色浅底背景 |
| 主色中浅 | `#C7D2FE` | `indigo-200` | 标签背景、选中态底色 |

### 辅色系

| 用途 | 色值 | Tailwind | 说明 |
|------|------|----------|------|
| 辅色 Secondary | `#14B8A6` | `teal-500` | 次要按钮、辅助图标 |
| 辅色浅 | `#CCFBF1` | `teal-100` | 辅色浅底 |

### 功能色

| 用途 | 色值 | Tailwind | 说明 |
|------|------|----------|------|
| 成功 Success | `#22C55E` | `green-500` | 正确、完成状态 |
| 成功浅 | `#DCFCE7` | `green-100` | 成功提示背景 |
| 警告 Warning | `#F59E0B` | `amber-500` | 提醒、注意状态 |
| 警告浅 | `#FEF3C7` | `amber-100` | 警告提示背景 |
| 错误 Error | `#EF4444` | `red-500` | 错误、删除操作 |
| 错误浅 | `#FEE2E2` | `red-100` | 错误提示背景 |

### 中性色

| 用途 | 色值 | Tailwind | 说明 |
|------|------|----------|------|
| 主文字 | `#1E293B` | `slate-800` | 标题、正文 |
| 次文字 | `#64748B` | `slate-500` | 辅助说明、音标 |
| 弱文字 | `#94A3B8` | `slate-400` | placeholder、禁用态 |
| 分割线 | `#E2E8F0` | `slate-200` | 列表分割线、边框 |
| 卡片背景 | `#FFFFFF` | `white` | 卡片、输入框背景 |
| 页面背景 | `#F8FAFC` | `slate-50` | 页面整体背景 |
| 底部导航背景 | `#FFFFFF` | `white` | 底部 tab bar 背景 |

---

## 3. 字体规范

### 字体家族

```css
/* 英文字体 - 适合英语学习，字母辨识度高 */
font-family: 'Inter', system-ui, -apple-system, sans-serif;

/* 中文字体 - 系统默认 */
font-family: -apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif;

/* 综合 font-family（推荐） */
font-family: 'Inter', -apple-system, 'PingFang SC', 'Microsoft YaHei', system-ui, sans-serif;
```

### 字号规范

| 层级 | 字号 | 行高 | 字重 | Tailwind | 用途 |
|------|------|------|------|----------|------|
| 大标题 | 28px | 36px | 700 | `text-[28px] leading-9 font-bold` | 应用名称 |
| 单词展示 | 32px | 40px | 700 | `text-3xl leading-10 font-bold` | 练习中的单词 |
| 句子展示 | 22px | 32px | 600 | `text-[22px] leading-8 font-semibold` | 练习中的句子 |
| 小标题 | 18px | 28px | 600 | `text-lg font-semibold` | 区域标题 |
| 正文 | 16px | 24px | 400 | `text-base` | 释义、翻译 |
| 辅助文字 | 14px | 20px | 400 | `text-sm` | 音标、词性、时间 |
| 注释 | 12px | 16px | 400 | `text-xs` | 标签、提示 |

---

## 4. 间距与圆角

### 间距 Token

| Token | 值 | Tailwind | 典型用途 |
|-------|------|----------|----------|
| xs | 4px | `p-1` / `gap-1` | 图标与文字间距 |
| sm | 8px | `p-2` / `gap-2` | 紧凑元素间距 |
| md | 12px | `p-3` / `gap-3` | 列表项内部间距 |
| base | 16px | `p-4` / `gap-4` | 卡片内边距、标准间距 |
| lg | 20px | `p-5` / `gap-5` | 区域间距 |
| xl | 24px | `p-6` / `gap-6` | 页面水平边距 |
| 2xl | 32px | `p-8` / `gap-8` | 大区块间距 |
| 3xl | 48px | `p-12` / `gap-12` | 页面顶部/底部留白 |

### 圆角规范

| 层级 | 值 | Tailwind | 用途 |
|------|------|----------|------|
| 小 | 8px | `rounded-lg` | 标签、小按钮 |
| 中 | 12px | `rounded-xl` | 输入框、次要卡片 |
| 大 | 16px | `rounded-2xl` | 主要卡片 |
| 超大 | 24px | `rounded-3xl` | 特殊容器、底部弹窗 |
| 圆形 | 9999px | `rounded-full` | 圆形按钮、头像 |

---

## 5. 页面设计

### 5.1 首页（练习页）

首页是用户最常接触的页面，设计核心是 **「快速开始练习」**。

#### 整体布局（自上而下）

```
┌─────────────────────────────┐
│  EnglishTrain               │  ← 应用名称
│  每天一点，进步一点            │  ← slogan
├─────────────────────────────┤
│  [ 单词 ]  [ 句子 ]          │  ← 模式切换 Tab
├─────────────────────────────┤
│  🔍 输入关键词（可选）        │  ← 搜索输入框
├─────────────────────────────┤
│                             │
│     ┌──────────────────┐    │
│     │   ★ 开始练习 ★    │    │  ← 主行动按钮
│     └──────────────────┘    │
│                             │
├─────────────────────────────┤  ← 练习卡片区（练习后出现）
│  ┌─────────────────────┐    │
│  │  abandon            │    │  ← 单词大字
│  │  /əˈbændən/    🔊   │    │  ← 音标 + 发音
│  │  v.                 │    │  ← 词性
│  │  · 放弃；遗弃        │    │  ← 释义
│  │  · 抛弃              │    │
│  │                     │    │
│  │  He abandoned the   │    │  ← 例句
│  │  plan.              │    │
│  │  他放弃了那个计划。   │    │  ← 例句翻译
│  └─────────────────────┘    │
│                             │
│  [  完成  ]  [ 再练一个 ]    │  ← 底部操作
├─────────────────────────────┤
│  🏠 练习    📋 记录         │  ← 底部导航
└─────────────────────────────┘
```

#### 细节说明

**顶部区域**
- 应用名称 "EnglishTrain"，使用主色 `indigo-500`，`text-[28px] font-bold`
- slogan "每天一点，进步一点"，使用次文字色 `slate-500`，`text-sm`
- 顶部区域上下各 `py-6`，水平 `px-6`

**模式切换 Tab**
- 两个 tab 平分宽度，使用 `rounded-xl` 容器
- 未选中态：文字色 `slate-500`，背景透明
- 选中态：文字色 `white`，背景色 `indigo-500`，带 `shadow-sm`
- 高度 `h-10`，`text-sm font-medium`
- Tab 容器背景 `slate-100`，`rounded-xl`，`p-1`

**关键词输入框**
- 左侧搜索图标，颜色 `slate-400`
- placeholder: "输入关键词筛选（可选）"
- 背景 `white`，边框 `slate-200`，圆角 `rounded-xl`
- 高度 `h-12`，`px-4`
- 聚焦态：边框色变为 `indigo-500`，带 `ring-2 ring-indigo-100`

**开始练习按钮**
- 尺寸：宽度 `w-full max-w-[280px]`，高度 `h-14`
- 背景：`indigo-500` 渐变到 `indigo-600`，即 `bg-gradient-to-r from-indigo-500 to-indigo-600`
- 文字：`white`，`text-lg font-semibold`
- 圆角：`rounded-2xl`
- 阴影：`shadow-lg shadow-indigo-500/25`
- hover 态：`shadow-xl shadow-indigo-500/30`，略微上移 `-translate-y-0.5`
- active 态：`scale-[0.98]`
- 上下留白 `my-8`，水平居中

**单词卡片**
- 背景 `white`，圆角 `rounded-2xl`
- 阴影 `shadow-sm`，边框 `border border-slate-100`
- 内边距 `p-6`
- 单词：`text-3xl font-bold text-slate-800`，底部 `mb-3`
- 音标行：`text-sm text-slate-500`，发音按钮 `w-8 h-8 rounded-full bg-indigo-50`，图标色 `indigo-500`
- 词性：`text-xs text-indigo-500 bg-indigo-50 px-2 py-0.5 rounded-md font-medium`
- 释义列表：`text-base text-slate-700`，每条前有圆点，`gap-1`
- 例句区域：顶部 `border-t border-slate-100 mt-4 pt-4`
  - 英文例句：`text-base text-slate-700 italic`
  - 中文翻译：`text-sm text-slate-500 mt-1`

**句子卡片**
- 与单词卡片相同的容器样式
- 句子：`text-[22px] leading-8 font-semibold text-slate-800`
- 发音按钮：同单词卡片
- 中文翻译：`text-base text-slate-500 mt-4`

**底部操作按钮**
- "完成" 按钮：`bg-green-500 text-white rounded-xl h-12 flex-1 font-medium`
- "再练一个" 按钮：`bg-indigo-50 text-indigo-600 rounded-xl h-12 flex-1 font-medium`
- 两个按钮水平排列，`gap-3`，`px-6`

---

### 5.2 记录页

#### 整体布局

```
┌─────────────────────────────┐
│  练习记录                    │  ← 页面标题
├─────────────────────────────┤
│  今天                       │  ← 日期分组标题
│  ┌─────────────────────┐    │
│  │  abandon      10:30 │    │
│  │  v. 放弃       单词  │    │
│  ├─────────────────────┤    │
│  │  How are you? 10:28 │    │
│  │  你好吗？      句子  │    │
│  └─────────────────────┘    │
│                             │
│  昨天                       │
│  ┌─────────────────────┐    │
│  │  ...                │    │
│  └─────────────────────┘    │
│                             │
├─────────────────────────────┤
│  🏠 练习    📋 记录         │
└─────────────────────────────┘
```

#### 空状态

```
┌─────────────────────────────┐
│  练习记录                    │
├─────────────────────────────┤
│                             │
│        📖 插图              │
│                             │
│    还没有练习记录            │
│    去首页开始第一次练习吧！   │
│                             │
│     [ 去练习 ]              │
│                             │
├─────────────────────────────┤
│  🏠 练习    📋 记录         │
└─────────────────────────────┘
```

#### 细节说明

**页面标题**
- "练习记录"，`text-lg font-semibold text-slate-800`
- `py-4 px-6`

**日期分组**
- 日期标签：`text-sm font-medium text-slate-500`，`px-6 py-2`
- 显示格式：今天 / 昨天 / MM月DD日

**记录列表项**
- 背景 `white`，左右 `mx-4`，圆角 `rounded-xl`
- 内边距 `px-4 py-3`
- 上行：单词/句子 `text-base font-medium text-slate-800` + 时间 `text-xs text-slate-400` 右对齐
- 下行：释义/翻译 `text-sm text-slate-500` + 类型标签
- 类型标签：
  - 单词：`text-xs bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-md`
  - 句子：`text-xs bg-teal-50 text-teal-600 px-2 py-0.5 rounded-md`
- 列表项之间无间距，用 `divide-y divide-slate-50` 分隔
- 同一日期的记录在同一个 `rounded-xl` 卡片内

**交互操作**
- 左滑显示操作按钮：
  - "重复练习"按钮：`bg-indigo-500 text-white`
  - "删除"按钮：`bg-red-500 text-white`
- 长按弹出操作菜单（备选方案）

**空状态**
- 插图：使用简笔画风格的书本/铅笔图标，颜色 `slate-300`
- 文字："还没有练习记录"，`text-base text-slate-500 font-medium`
- 副文字："去首页开始第一次练习吧！"，`text-sm text-slate-400`
- 按钮："去练习"，使用主色次要按钮样式

---

### 5.3 底部导航

```
┌──────────────┬──────────────┐
│   🏠 练习    │   📋 记录    │
└──────────────┴──────────────┘
```

#### 细节说明

- 高度：`h-16`（不含安全区域）
- 背景：`white`，顶部边框 `border-t border-slate-100`
- 两个 tab 平分宽度，垂直排列图标和文字
- 图标大小：`w-6 h-6`
- 文字大小：`text-xs mt-1`
- 未激活态：图标和文字色 `slate-400`
- 激活态：图标和文字色 `indigo-500`，图标填充
- 底部安全区域：`pb-safe`（iOS 底部安全区）

Tab 项：
| Tab | 图标 | 文字 |
|-----|------|------|
| 练习 | Home / BookOpen | 练习 |
| 记录 | ClipboardList / List | 记录 |

---

## 6. 组件规范

### 6.1 按钮

#### 主要按钮 (Primary)

```
背景: bg-indigo-500 (hover: bg-indigo-600)
文字: text-white font-medium
圆角: rounded-xl
高度: h-12 (标准) / h-14 (大号)
内边距: px-6
阴影: shadow-sm
过渡: transition-all duration-200
active: scale-[0.98]
disabled: opacity-50 cursor-not-allowed
```

#### 次要按钮 (Secondary)

```
背景: bg-indigo-50 (hover: bg-indigo-100)
文字: text-indigo-600 font-medium
圆角: rounded-xl
高度: h-12
内边距: px-6
过渡: transition-all duration-200
```

#### 文字按钮 (Text)

```
背景: transparent (hover: bg-slate-50)
文字: text-indigo-500 font-medium
圆角: rounded-lg
高度: h-10
内边距: px-4
```

#### 危险按钮 (Danger)

```
背景: bg-red-500 (hover: bg-red-600)
文字: text-white font-medium
圆角: rounded-xl
高度: h-12
```

### 6.2 卡片

```
背景: bg-white
圆角: rounded-2xl
阴影: shadow-sm
边框: border border-slate-100
内边距: p-6 (标准) / p-4 (紧凑)
```

hover 态（可选）：
```
hover:shadow-md
transition-shadow duration-200
```

### 6.3 标签 (Tag/Badge)

#### 类型标签

```
字号: text-xs
字重: font-medium
内边距: px-2 py-0.5
圆角: rounded-md

单词标签: bg-indigo-50 text-indigo-600
句子标签: bg-teal-50 text-teal-600
```

#### 词性标签

```
字号: text-xs
字重: font-medium
内边距: px-2 py-0.5
圆角: rounded-md
样式: bg-indigo-50 text-indigo-500
```

### 6.4 输入框

```
背景: bg-white
边框: border border-slate-200
圆角: rounded-xl
高度: h-12
内边距: px-4
文字色: text-slate-800
placeholder色: text-slate-400

聚焦态:
  border-indigo-500
  ring-2 ring-indigo-100
  outline-none

过渡: transition-all duration-200
```

### 6.5 Toast 提示

#### 成功 Toast

```
背景: bg-green-50
边框: border border-green-200
文字: text-green-800
图标: CheckCircle (green-500)
圆角: rounded-xl
内边距: px-4 py-3
阴影: shadow-lg
```

#### 错误 Toast

```
背景: bg-red-50
边框: border border-red-200
文字: text-red-800
图标: XCircle (red-500)
圆角: rounded-xl
内边距: px-4 py-3
阴影: shadow-lg
```

#### Toast 行为
- 从顶部滑入，停留 3 秒后自动消失
- 支持手动滑动关闭
- 同时最多显示一个 Toast

---

## 7. 动画与过渡

### 7.1 卡片出现

```css
/* 从下向上淡入滑入 */
@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

animation: slideUp 0.4s ease-out;
```

Tailwind 实现：`animate-in slide-in-from-bottom-5 fade-in duration-400`

### 7.2 页面切换

```css
/* 淡入淡出 */
transition: opacity 0.2s ease-in-out;
```

使用 Next.js / React 的页面过渡方案，配合 `framer-motion` 或 CSS transition。

### 7.3 按钮点击反馈

```css
/* 微缩放 */
button:active {
  transform: scale(0.98);
}

transition: transform 0.1s ease;
```

Tailwind：`active:scale-[0.98] transition-transform duration-100`

### 7.4 发音播放动画

```css
/* 音波扩散效果 */
@keyframes pulse-ring {
  0% {
    transform: scale(1);
    opacity: 1;
  }
  100% {
    transform: scale(1.5);
    opacity: 0;
  }
}

/* 播放时图标缩放 */
@keyframes bounce-soft {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.1); }
}
```

播放状态下，发音按钮外围显示扩散光环，图标微微跳动。

### 7.5 Tab 切换

```css
/* 选中态背景滑动 */
transition: all 0.2s ease;
```

使用 `transform: translateX()` 让选中背景在两个 tab 之间平滑滑动。

### 7.6 列表项滑动

```css
/* 左滑删除/操作 */
transition: transform 0.2s ease;
```

---

## 8. 移动端适配

### 8.1 断点

| 断点 | 宽度 | Tailwind 前缀 | 说明 |
|------|------|---------------|------|
| 默认 | < 640px | 无 | 手机竖屏（设计基准） |
| sm | >= 640px | `sm:` | 大屏手机/小平板 |
| md | >= 768px | `md:` | 平板 |
| lg | >= 1024px | `lg:` | 桌面端 |

### 8.2 布局适配规则

**手机端（默认）**
- 卡片全宽：`w-full`
- 页面水平边距：`px-4` 或 `px-6`
- 单列布局

**平板端（md）**
- 内容区域最大宽度：`max-w-lg mx-auto`（512px）
- 卡片保持居中

**桌面端（lg）**
- 内容区域最大宽度：`max-w-xl mx-auto`（576px）
- 可考虑居中卡片布局，两侧留白

### 8.3 触摸友好设计

- 所有可点击元素最小尺寸：`min-w-[44px] min-h-[44px]`
- 按钮高度不低于 `h-12`（48px）
- 列表项高度不低于 `h-12`（48px）
- 图标按钮：`w-10 h-10` 或 `w-8 h-8`（含足够 padding）
- 元素之间留足间距避免误触

### 8.4 安全区域

```css
/* iOS 底部安全区域 */
padding-bottom: env(safe-area-inset-bottom);

/* Tailwind */
pb-[env(safe-area-inset-bottom)]
/* 或使用 tailwindcss-safe-area 插件 */
```

底部导航栏需额外适配 iPhone 底部指示条区域。

### 8.5 其他移动端考量

- 禁用页面缩放（学习类应用无需缩放）
- 输入框聚焦时页面自动上推，避免被键盘遮挡
- 发音按钮足够大，方便单手操作
- 滚动区域使用 `-webkit-overflow-scrolling: touch` 优化滚动体验

---

## 9. 暗色模式（可选/后续）

当前版本暂不实现暗色模式，但在开发中预留扩展空间：

### 预留策略

- 所有颜色使用 Tailwind 的语义化 class（如 `bg-white dark:bg-slate-900`）
- 不硬编码颜色值到组件中
- 使用 CSS 变量或 Tailwind 主题配置管理颜色

### 暗色模式配色参考（后续实现）

| 用途 | 亮色 | 暗色 |
|------|------|------|
| 页面背景 | `slate-50` | `slate-950` |
| 卡片背景 | `white` | `slate-900` |
| 主文字 | `slate-800` | `slate-100` |
| 次文字 | `slate-500` | `slate-400` |
| 边框 | `slate-200` | `slate-800` |
| 底部导航 | `white` | `slate-900` |

---

## 附录：Tailwind CSS 配置建议

```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#EEF2FF',
          100: '#E0E7FF',
          200: '#C7D2FE',
          500: '#6366F1',
          600: '#4F46E5',
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'PingFang SC', 'Microsoft YaHei', 'system-ui', 'sans-serif'],
      },
      animation: {
        'slide-up': 'slideUp 0.4s ease-out',
        'pulse-ring': 'pulse-ring 1s ease-out infinite',
      },
      keyframes: {
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(1)', opacity: '1' },
          '100%': { transform: 'scale(1.5)', opacity: '0' },
        },
      },
    },
  },
}
```
