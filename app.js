(function () {
  const I18N = {
    en: {
      'nav.research': 'Research',
      'nav.experience': 'Experience',
      'nav.projects': 'Projects',
      'nav.honors': 'Honors',
      'intro.affiliation': 'Undergraduate in Computer Science & Technology · Macau University of Science and Technology (2024–2028)',
      'intro.bio': '<p>I am a Computer Science undergraduate at Macau University of Science and Technology, working on machine learning interpretability, LLM inference security, and quantitative mechanism design. My recent research covers variance reduction for Monte Carlo SHAP estimation, directional auditing of low-precision LLM inference, and multi-victim information disclosure in DeFi order flow auctions.</p><p>On the engineering side, I have interned at Emotional Byte AI and CITIC Securities, shipping full-stack AI video, dialogue, and sharded analytics systems alongside industry and execution backtesting research.</p>',
      'link.portfolio': 'Portfolio Demos',
      'sec.research': 'Research',
      'sec.experience': 'Experience',
      'sec.projects': 'Selected Projects',
      'sec.honors': 'Honors & Competitions',
      'sec.stack': 'Tools',
      'tab.all': 'All',
      'tab.quant': 'Quant & Finance',
      'tab.fullstack': 'AI & Full-Stack',
      'tab.systems': 'Competitions & Systems',
      'stack.lang': 'Languages',
      'stack.ml': 'Research & Data',
      'stack.sys': 'Systems & Web',
      'footer.updated': 'Last updated Dec 2026',
      'ui.more': 'details',
      'ui.less': 'hide',
      'ui.code': 'code',
      'ui.live': 'live'
    },
    zh: {
      'nav.research': '科研',
      'nav.experience': '实习经历',
      'nav.projects': '项目',
      'nav.honors': '竞赛荣誉',
      'intro.affiliation': '澳门科技大学（MUST）· 计算机科学与技术本科在读（2024–2028）',
      'intro.bio': '<p>澳门科技大学计算机科学与技术专业本科生，目前在机器学习可解释性、大模型推理安全与量化机制设计方向做研究。近期工作包括面向蒙特卡洛 SHAP 的方差缩减采样、低精度 LLM 推理的方向审计，以及 DeFi 订单流拍卖中的多受害者信息披露问题。</p><p>工程方面，曾先后在 Emotional Byte AI 与中信证券实习，参与过 AI 视频创作、多模型对话与分片数据分析系统的全栈开发，也做过行业分析与交易执行回测。</p>',
      'link.portfolio': '作品集演示',
      'sec.research': '科研工作',
      'sec.experience': '实习经历',
      'sec.projects': '代表项目',
      'sec.honors': '竞赛与荣誉',
      'sec.stack': '常用工具',
      'tab.all': '全部',
      'tab.quant': '量化与金融',
      'tab.fullstack': 'AI 产品与全栈',
      'tab.systems': '竞赛与系统',
      'stack.lang': '编程语言',
      'stack.ml': '研究与数据',
      'stack.sys': '系统与工程',
      'footer.updated': '更新于 2026 年 12 月',
      'ui.more': '展开细节',
      'ui.less': '收起',
      'ui.code': '代码',
      'ui.live': '在线演示'
    }
  };

  const RESEARCH = [
    {
      id: 'ieee-eeps-microgrid',
      year: '2026',
      meta: {
        en: 'Zijie Zhuo*, Shuchang Wang, Yuantai Zheng · 2026 IEEE-EEPS (First & Corresponding Author)',
        zh: '卓子杰*、王舒畅、郑元泰 · 2026 IEEE-EEPS（第一作者兼通讯作者）'
      },
      title: {
        en: 'Machine Learning-Assisted Selective Re-Optimization for PV-Battery Microgrid Energy Management',
        zh: '基于机器学习辅助选择性重优化的光储微电网能量管理'
      },
      desc: {
        en: 'Proposes a one-sided ExtraTrees value-prediction gate trained on exact same-information-set KEEP/REVISE scenario-CVaR comparisons to skip low-value intraday evaluations while keeping the exact constrained LP optimizer solely responsible for schedule revisions. Across 92 held-out days (276 issues), it skips 13.0% of exact evaluations (72 LP solves) with 3 false skips and +0.031% operating cost.',
        zh: '提出面向光储微电网能量管理的单边选择性重优化框架：以同信息集 KEEP/REVISE 场景 CVaR 精确对比构造重优化价值标签，由 ExtraTrees 门控跳过低价值日内评估，其余事件回退至精确线性规划求解器（学习模型从不直接生成调度方案）。在 92 天留出测试（276 次评估）中跳过 13.0% 精确评估（减少 72 次 LP 求解），误跳 3 次，运行成本变化 +0.031%。'
      },
      bullets: {
        en: [
          'Uses strict chronological separation (Feb–Aug 2025 development, Sep threshold calibration, Oct–Dec untouched closed-loop test) over 144 ten-minute intervals/day with 12 causal residual scenarios and 0.90-level emergency-cost CVaR.',
          'Reports honest operational boundaries: emergency energy rises by +1.75% (daily cost-difference block-bootstrap 95% CIs cross zero), solver-call reduction does not yield wall-clock speedup on small LPs (48.47 s vs. 49.31 s), and cross-site/cross-year generalization remains open.'
        ],
        zh: [
          '采用严格时间顺序划分（2025 年 2–8 月开发、9 月单边阈值校准、10–12 月闭环留出测试），按每日 144 个 10 分钟时段、12 条因果残差场景与 0.90 置信水平应急成本 CVaR 建模。',
          '如实报告边界：应急购电增加 +1.75%（逐日成本差移动块 Bootstrap 95% 置信区间跨零），小规模 LP 下求解次数减少未转化为墙钟时间加速（48.47 s vs. 49.31 s），跨站点与跨年泛化仍为开放问题。'
        ]
      },
      stack: 'Python · Linear Programming · Scenario-CVaR · ExtraTrees · Closed-Loop Simulation · LaTeX',
      expanded: false
    },
    {
      id: 'dual-calscale-signedz',
      year: '2026',
      meta: {
        en: 'Independent Research · 44-page manuscript & reproducibility archive',
        zh: '独立研究 · 44 页手稿与可复现实验归档'
      },
      title: {
        en: 'Dual-CalScale-SignedZ: Directional Tolerance-Budget Attacks & Auditing for Low-Precision Optimistic LLM Inference',
        zh: 'Dual-CalScale-SignedZ：低精度乐观 LLM 推理的方向性容忍预算攻击与审计'
      },
      desc: {
        en: 'Shows that magnitude-only quantile envelopes in optimistic LLM verification suffer 100% single-step directional bypass in BF16/FP16 across Qwen2.5-7B-Instruct (A100) and Qwen3-1.7B (Apple M4), and introduces a fixed-scale conformal directional auditor that catches 100% of evaluated bypasses while keeping benign FPR ≤ 5%.',
        zh: '揭示低精度乐观 LLM 推理验证中仅依赖幅值分位数包络的方向盲区——在 A100（Qwen2.5-7B-Instruct）与 Apple M4（Qwen3-1.7B）上可实现 100% 单步 BF16/FP16 方向绕过；提出基于三路 split-conformal 校准的定标方向审计器，在误报率 ≤ 5% 下检出 100% 评估绕过攻击。'
      },
      bullets: {
        en: [
          'Evaluated across MMLU, BoolQ, and a 200-sample UCI SMS Spam triage benchmark, where directional drift raises malicious FNR from 13–14% to 86–87% (unconditional) and 100% (selective).',
          'Backed by a fixed-pair First-Order Margin Bound and finite-sample exchangeable Bonferroni-Conformal calibration; restores 13–14% triage FNR under per-query auditing (or 10–20% overhead under 5–10% Stage-1 gating).'
        ],
        zh: [
          '在 MMLU、BoolQ 及 200 样本 UCI SMS Spam 分诊基准上验证：梯度对齐漂移将恶意分诊漏报率从 13–14% 推高至 86–87%（无条件）与 100%（选择性绕过）。',
          '给出固定配对一阶边界误差界与有限样本可交换 Bonferroni-Conformal 校准；逐查询审计可恢复 13–14% 基线漏报率，5–10% Stage-1 门控下额外开销为 10–20%。'
        ]
      },
      stack: 'Python · PyTorch · CUDA / MPS (BF16 / FP16) · Conformal Prediction · LaTeX',
      expanded: false
    },
    {
      id: 'defi-ofa',
      year: '2026',
      meta: {
        en: 'Independent Research · 34-page manuscript & zero-mock Ethereum mainnet replay',
        zh: '独立研究 · 34 页手稿与零 Mock 以太坊主网回放'
      },
      title: {
        en: 'Multi-Victim Information Disclosure in Single-Pool Adversarial DeFi Order Flow Auctions',
        zh: '单池对抗性 DeFi 订单流拍卖中的多受害者信息披露与认证门控'
      },
      desc: {
        en: 'Derives an exact multi-tick Uniswap V3 certification bound (0.000% revert across 90,000 Monte Carlo runs vs. 56.13–66.30% for lower-bound-only prior formulas) and quantifies optimal subset sandwich attacks (+286.9% profit on 5 bps V3 pools) on 7,078 real mainnet swaps.',
        zh: '推导精确跨档 Uniswap V3 认证上界（90,000 次蒙特卡洛抽样 0.000% 回滚，对比仅下界公式的 56.13–66.30%），并基于 7,078 笔真实主网 Swap 量化最优子集三明治攻击在 5 bps V3 池带来的 +286.9% 利润增益。'
      },
      bullets: {
        en: [
          'Replayed 4 volatility-selected Ethereum mainnet days (7,078 Top-5 swaps, 2,771 decoded slippages); optimal 2^m−1 subset ordering yields +1.128 bps (95% CI [+0.237, +2.524]) on 5 bps pools while 30 bps pools remain immune (0.000 bps).',
          'Honestly documents neural persuasion M1_MinMass(20) failure under heavy-tailed MEV (−0.114 bps median net welfare in Regime A), favoring zero-ML physical gating with Conservative_Grid_DP.'
        ],
        zh: [
          '覆盖 4 个按波动率筛选的以太坊主网日（7,078 笔 Top-5 池 Swap、2,771 笔解码滑点）：5 bps 池子集排序增益为 +1.128 bps（95% CI [+0.237, +2.524]），30 bps 池保持免疫（0.000 bps）。',
          '如实报告端到端神经说服 M1_MinMass(20) 在重尾 MEV 下的失效（Regime A 中位净福利 −0.114 bps），转向零 ML 物理认证门控与单边保守网格动态规划。'
        ]
      },
      stack: 'Python · Uniswap V3 / SwapMath · Dynamic Programming · Mainnet Replay · LaTeX',
      expanded: false
    },
    {
      id: 'mass-shap',
      year: '2026',
      meta: {
        en: 'First Author (faculty advisor as corresponding author) · Submitted to Knowledge and Information Systems (KAIS)',
        zh: '第一作者（导师通讯）· 投稿 Knowledge and Information Systems (KAIS)'
      },
      title: {
        en: 'Model-Induced Kernel Stratification and Per-Row Resampling for Background-Averaged Monte Carlo Shapley Estimation (MASS)',
        zh: '基于模型诱导核分层与逐行重抽样的背景平均蒙特卡洛 Shapley 值估计（MASS）'
      },
      desc: {
        en: 'Unifies background compression and stratified resampling through a model-induced kernel k_φ(b, b\'), achieving 0.52 / 0.44 / 0.49× median noise-corrected relative MSE across 40 tabular datasets (0.54 / 0.41 / 0.45× on 32 confirmation sets) under equal call budgets.',
        zh: '通过模型诱导核 k_φ(b, b\') 统一分析背景压缩与分层重抽样；在同等模型调用预算下，40 个表格数据集的中位噪声校正相对 MSE 降至最强逐行基线的 0.52 / 0.44 / 0.49×（32 个确认集为 0.54 / 0.41 / 0.45×）。'
      },
      bullets: {
        en: [
          'Shows fixed-subset compression incurs non-vanishing MMD² bias, whereas independent stratified resampling remains unbiased while converting the within-stratum k-means objective into a 1/n variance term.',
          'Validated on 2 external KEEL lockboxes plus time-series and cross-model checks; explicitly documents boundaries where fixed small-background explainers still favor compression or inner-noise-dominated models trigger automatic pilot fallback.'
        ],
        zh: [
          '证明固定子集压缩存在非零 MMD² 偏差，而独立构造的分层重抽样在保持无偏性的同时将层内 k-means 目标转化为 1/n 方差项。',
          '经 2 组外部 KEEL 锁箱及时间序列/跨模型补充验证；明确披露适用边界（固定小背景确定性解释器仍更适合压缩、内层噪声主导场景由独立 Pilot 自动触发安全回退）。'
        ]
      },
      stack: 'Python · PyTorch · SHAP · scikit-learn · NumPy · LaTeX',
      expanded: false
    }
  ];

  const EXPERIENCE = [
    {
      org: { en: 'Emotional Byte AI Inc.', zh: 'Emotional Byte AI Inc.' },
      role: { en: 'Full-Stack Engineering Intern', zh: '全栈开发实习生' },
      date: '2026.06 – 2026.10',
      desc: {
        en: 'Led and shipped multiple production modules supporting million-user AI products: Face Mosaic (automated video face-anonymization pipeline), DanceVideo (Decimal precision model billing, shared asset library, BytePlus VOD super-resolution, short-drama studio), KissMe Insight (128-shard conversation & consumption analytics), Creator Radar (Playwright crawler), Lumina Admin, and a multi-model AI roleplay streaming chat engine.',
        zh: '主导并独立交付多个面向百万级用户 AI 产品的核心模块与线上维护：Face Mosaic 视频隐私打码流程、DanceVideo 统一计费/共享素材库/视频超分与短剧工作台、KissMe Insight 128 分片数据分析后台、Creator Radar Playwright 采集插件、Lumina 管理后台，以及应用于多款产品的 AI 角色扮演流式对话引擎。'
      }
    },
    {
      org: { en: 'CITIC Securities', zh: '中信证券' },
      role: { en: 'Industry Research Intern', zh: '行业研究实习生' },
      date: '2026.07 – 2026.08',
      desc: {
        en: 'Covered AI, semiconductors, data-center REITs, and consumer sectors; analyzed A-share K-shaped divergence, index-enhancement rebalancing, and institutional flow structure. Authored a ¥10M multi-asset allocation proposal and built a minute-level execution backtest & TCA pipeline (TWAP, VWAP, POV) with out-of-sample risk constraints.',
        zh: '围绕 AI、半导体、数据中心 REITs 及消费行业梳理景气度与盈利传导；分析 A 股 K 型分化、指数增强调仓与机构资金结构；完成 1,000 万元多资产配置计划书，并实现 TWAP/VWAP/POV 分钟级执行回测与交易成本分析流程。'
      }
    }
  ];

  const PROJECTS = [
    {
      id: 'groupproof',
      category: 'fullstack',
      year: '2026',
      role: { en: 'Team Lead', zh: '项目负责人' },
      title: {
        en: 'GroupProof — Course Group Collaboration & Governance Platform',
        zh: 'GroupProof 课程小组协作与治理平台'
      },
      desc: {
        en: 'Production full-stack platform (Next.js 15, FastAPI, PostgreSQL 18 pgvector, Redis, Celery) spanning Student, Teacher 5-Hub, and Admin workbenches, with GitHub/Feishu bridges, task-anchored code attribution v2, and AI-authored 7-chapter closing reports.',
        zh: '全栈课程小组协作与过程证明平台（Next.js 15 / FastAPI / PostgreSQL 18 pgvector / Redis / Celery），覆盖学生端、教师 5-Hub 与专属管理后台，打通 GitHub/飞书桥接、任务锚定贡献度归因 v2 与 AI 7 章节结题报告导出。'
      },
      bullets: {
        en: [
          'Led architecture, Alembic schema evolution (47 migrations), Admin User 360, CSV dry-run bulk import, and AI latency diagnostics.',
          'Built GitHub sync and Feishu group bridge with automatic evidence snapshots, Git author alias merging, and read-only cross-module permission boundaries.',
          'Implemented PDF/DOCX closing reports with vector SVG/CJK charts, 3-batch anti-truncation, dual-model fallback, and PG16 / Railway Staging stress testing.'
        ],
        zh: [
          '统筹全栈架构与 47 个 Alembic 迁移，落地管理端用户 360、CSV 批量预检导入、AI 失败诊断与延迟分位及集成健康监控。',
          '打通 GitHub 同步与飞书群桥接，实现自动证据快照、成员实名与 Git 别名归并及跨模块只读权限隔离。',
          '实现纯矢量/高 DPI 中文图表的 AI 结题报告与 PDF/DOCX 导出（3 批次防截断、双模型回退），完成本地 PG16 与 Railway Staging 压测发布。'
        ]
      },
      stack: 'Next.js 15 · React 19 · TypeScript · FastAPI · PostgreSQL 18 · Redis · Celery · Docker · Playwright',
      repo: null,
      live: 'https://groupproof-production-production.up.railway.app'
    },
    {
      id: 'institutional-exec',
      category: 'quant',
      year: '2026',
      role: { en: 'Independent Research & Dev', zh: '独立研究与开发' },
      title: {
        en: 'Institutional Execution Algorithm Lab',
        zh: '机构交易执行算法实验平台'
      },
      desc: {
        en: 'Reproducible execution simulator with a compiled C++17/pybind11 limit-order-book engine, Almgren–Chriss optimal execution, and 201,600 stress-test runs across 30 A-share stocks × 76 trading days.',
        zh: '可复现机构大单执行平台，集成编译态 C++17 / pybind11 限价订单簿撮合引擎、Almgren–Chriss 最优执行，以及覆盖 30 只 A 股 × 76 个交易日的 201,600 条压力测试。'
      },
      bullets: {
        en: [
          'Audited Smart-TWAP slicing logic, caught indirect future-information leakage from full-day normalization, replaced it with causal remaining-time allocation, and added look-ahead regression tests.',
          'Used rolling out-of-sample evaluation with stock-day clustered Bootstrap; found Smart-TWAP has no stable advantage over TWAP/VWAP and characterized slippage vs. completion trade-offs.'
        ],
        zh: [
          '审查 Smart-TWAP 拆单逻辑，发现全天归一化引入的间接未来信息风险，改为基于剩余时间与剩余数量的因果分配并补充前视回归测试。',
          '采用滚动样本外与股票—交易日聚类 Bootstrap 评估，客观证实 Smart-TWAP 相对 TWAP/VWAP 无稳定优势，并分析市场状态、订单规模与完成率的权衡。'
        ]
      },
      stack: 'Python · C++17 · pybind11 · Pandas · NumPy · Streamlit',
      repo: null
    },
    {
      id: 'fund-ranking',
      category: 'quant',
      year: '2026',
      role: { en: 'Independent Research & Dev', zh: '独立研究与开发' },
      title: {
        en: 'Mutual-Fund Risk–Return Evaluation & Screening System',
        zh: '公募基金风险收益评价与量化筛选系统'
      },
      desc: {
        en: 'Local-first fund research workstation (FastAPI + SQLite + AkShare) screening 100 equity/hybrid funds down to 55 qualified candidates with multi-factor scoring, LIME local explanations, and Walk-Forward validation.',
        zh: '本地可部署的基金研究工作台（FastAPI + SQLite + AkShare），对 100 只股票/混合型基金完成数据准入（保留 55 只），支持多因子评分、LIME 局部解释与 Walk-Forward 样本外验证。'
      },
      bullets: {
        en: [
          'Supports aggressive/balanced/conservative investor profiles, factor correlation diagnostics, portfolio constraints, rebalancing analysis, and Word/PDF/Excel report export.',
          'Explicitly distinguishes historical risk–return evaluation from future return forecasting and discloses factor redundancy and sample limitations.'
        ],
        zh: [
          '实现激进/平衡/稳健投资者画像、因子相关性诊断、组合约束、再平衡分析与 Word/PDF/Excel 报告导出。',
          '明确区分历史风险收益评价与未来收益预测，并在报告中披露因子冗余、样本依赖与数据质量边界。'
        ]
      },
      stack: 'Python · FastAPI · SQLite · AkShare · Pandas · scikit-learn · Docker',
      repo: null
    },
    {
      id: 'lumina-ai',
      category: 'fullstack',
      year: '2026',
      role: { en: 'Full-Stack / Admin Contributor', zh: '全栈与管理后台参与' },
      title: {
        en: 'Lumina AI — Multimodal Character & UGC Content Platform',
        zh: 'Lumina AI 多模态内容平台与独立管理后台'
      },
      desc: {
        en: 'Production AI character and UGC platform spanning 7 business domains and 24 PostgreSQL tables, with a multi-model AIRouter (DeepSeek, Claude, Wanxiang, Doubao, Seedance) and a standalone Next.js Admin deployed on Cloudflare Workers.',
        zh: '多模态 AI 角色与 UGC 内容平台，覆盖 7 个业务域与 24 张 PostgreSQL 核心表，集成多模型 AIRouter（DeepSeek、Claude、通义万相、豆包、Seedance）及部署于 Cloudflare Workers 的独立管理后台。'
      },
      bullets: {
        en: [
          'Contributed to domain modeling across Identity, Character, Chat, Bond, Content, Social, and Async workflows.',
          'Maintained Google/Telegram OAuth, admin content/character operations, Docker multi-stage builds, and OpenNext Cloudflare deployment.'
        ],
        zh: [
          '围绕 Identity、Character、Chat、Bond、Content、Social、Async 参与数据结构建模与产品流程建设。',
          '维护独立管理后台的 OAuth 认证、角色/内容管理、Docker 多阶段构建与 Cloudflare Workers（OpenNext）发布链路。'
        ]
      },
      stack: 'Next.js 15 · React 19 · TypeScript · FastAPI · PostgreSQL · Redis · Cloudflare Workers · Docker',
      repo: null
    },
    {
      id: 'dancevideo',
      category: 'fullstack',
      year: '2026',
      role: { en: 'Backend Intern', zh: '后端开发实习' },
      title: {
        en: 'DanceVideo — AI Video & Short-Drama Creation Platform',
        zh: 'DanceVideo AI 视频与短剧创作平台'
      },
      desc: {
        en: 'AI video and short-drama studio backend featuring shared asset libraries, R2V-first episode/shot pipelines, BytePlus VOD super-resolution with local fallback, KissMe internal media bridge, and Decimal precision billing.',
        zh: 'AI 视频与短剧创作平台后端，包含共享素材库、R2V 主导的剧本/分集/分镜资产流水线、BytePlus VOD 超分与本地回退、KissMe 内部媒体桥接及 Decimal 精确计费。'
      },
      bullets: {
        en: [
          'Unified model usage accounting (tokens, duration, resolution) with Decimal billing and Alembic migrations.',
          'Integrated BytePlus VOD super-resolution with automatic local upscale fallback, direct Cloudflare R2 uploads, and native Face Mosaic worker integration.'
        ],
        zh: [
          '统一记录模型调用的 Token、时长与分辨率，使用 Decimal 实现精确计费并配套 Alembic 数据库迁移。',
          '接入 BytePlus VOD 超分并在导入失败时自动回退本地超分与 R2 直传，集成 Face Mosaic 隐私打码与 Seedream 端点容灾。'
        ]
      },
      stack: 'Python · FastAPI · PostgreSQL · Alembic · Cloudflare R2 · FFmpeg · BytePlus VOD',
      repo: null
    },
    {
      id: 'kissme-insight',
      category: 'fullstack',
      year: '2026',
      role: { en: 'Data Platform Dev', zh: '数据平台与分析后台开发' },
      title: {
        en: 'KissMe Insight — Sharded Conversation & Consumption Analytics',
        zh: 'KissMe Insight 数据洞察后台'
      },
      desc: {
        en: 'Read-only User 360, consumption trend, and async semantic conversation analytics workbench operating over ~41.9M messages across 128 MySQL shards routed by CRC32(conversation_id) % 128.',
        zh: '面向约 4,190 万条消息、128 张 MySQL 分片表的只读数据洞察后台，支持用户 360、消费趋势与异步会话语义分析。'
      },
      bullets: {
        en: [
          'Designed session-first lookup routing via CRC32(conversation_id) % 128 with Beijing 08:00 day-boundary alignment and optional ClickHouse OLAP acceleration.',
          'Moved translation, summarization, intent, and satisfaction analyses into cached background jobs with 2.5s polling, read-only guards, and schema contract checks.'
        ],
        zh: [
          '实现先定位会话、再按 CRC32(conversation_id) % 128 路由消息表的读取方案，对齐北京时间早 8 点日切口径并支持 ClickHouse OLAP。',
          '将翻译、摘要、意图与需求满足度分析改造为缓存后台任务与 2.5 秒轮询，落实只读隔离、敏感审计与 Schema 契约校验。'
        ]
      },
      stack: 'React · TypeScript · Vite · ECharts · FastAPI · MySQL · Redis · ClickHouse',
      repo: null
    },
    {
      id: 'face-mosaic',
      category: 'fullstack',
      year: '2026',
      role: { en: 'Independent Full-Stack', zh: '独立全栈开发' },
      title: {
        en: 'Face Mosaic — Streaming Video Privacy Pipeline',
        zh: 'Face Mosaic 视频隐私处理工具'
      },
      desc: {
        en: 'Automated video face-anonymization system combining CenterFace detection, Norfair multi-object tracking, scene-change re-detection, and streaming FFmpeg H.264/AAC processing with crash-recoverable workers.',
        zh: '结合 CenterFace 检测、Norfair 多目标跟踪、场景切换重检与 FFmpeg 流式 H.264/AAC 处理的自动视频人脸打码工具。'
      },
      bullets: {
        en: [
          'Preserves original duration, aspect ratio, orientation, and audio without loading full videos into memory; includes scale-adaptive mosaic to reduce jitter.',
          'Implemented async job queue, crash recovery, per-user isolation, remote URL safety guards, and Cloudflare R2 upload retries with regression tests.'
        ],
        zh: [
          '通过 FFmpeg 流式处理保留原片时长、画幅、方向与音轨，避免整片载入内存；随人脸尺度自适应调整马赛克减少抖动。',
          '实现异步队列、崩溃恢复、用户级数据隔离、URL 安全校验与 R2 上传重试，配套关键边界回归测试。'
        ]
      },
      stack: 'Python · FastAPI · OpenCV · CenterFace · Norfair · FFmpeg · Next.js · SQLite · Cloudflare R2',
      repo: null
    },
    {
      id: 'ai-roleplay',
      category: 'fullstack',
      year: '2026',
      role: { en: 'Full-Stack Dev', zh: '全栈开发' },
      title: {
        en: 'AI Roleplay Configuration & Streaming Chat Engine',
        zh: 'AI 角色扮演配置与流式聊天平台'
      },
      desc: {
        en: 'Multi-character SSE dialogue engine with modular prompt assembly, state-machine triggers, cross-turn repetition detection/dedup, and multi-provider routing (OpenRouter, Anthropic, Seed).',
        zh: '多角色 SSE 流式对话引擎，支持模块化提示词组装、状态机事件触发、跨轮重复去重与多模型路由（OpenRouter / Anthropic / Seed），已应用于多款线上产品。'
      },
      bullets: {
        en: [
          'Structured base rules, turn-level temporary rules, history, and user inputs to prevent prompt override and context truncation issues.',
          'Built cross-turn repeated phrase detection, similarity filtering, and consecutive-response cleanup with regression test coverage.'
        ],
        zh: [
          '分层组装基础规则、临时规则、历史上下文与用户输入，解决长对话规则覆盖与 Token 裁剪问题。',
          '实现跨轮重复短语检测、相似度过滤与连续回复清理，并补充端到端回归测试。'
        ]
      },
      stack: 'React · TypeScript · FastAPI · SQLAlchemy · PostgreSQL · SSE',
      repo: null
    },
    {
      id: 'creator-radar',
      category: 'fullstack',
      year: '2026',
      role: { en: 'Independent Dev', zh: '独立开发' },
      title: {
        en: 'Creator Radar — Resilient Public Creator Crawler',
        zh: 'Creator Radar 创作者数据采集与质量标注系统'
      },
      desc: {
        en: 'Railway-deployed FastAPI + Playwright bounded crawler with SQLite WAL checkpoints, SSRF/private-IP guards, and field-level quality labels (verified on 454 Linkin.Love and 244 Rubii profiles with zero page failures).',
        zh: '部署于 Railway 的 FastAPI + Playwright 断点续跑采集系统，支持 SQLite WAL 状态保存、SSRF 防护与字段级质量标注（实测 Linkin.Love 454 位与 Rubii 244 位创作者零页面失败）。'
      },
      bullets: {
        en: [
          'Tracks coverage, failure counts, elapsed time, and field completeness, explicitly separating observed sample crawls from platform-wide totals.',
          'Supports Excel export and Chrome extension capture with Basic Auth and unit/API tests.'
        ],
        zh: [
          '记录抓取覆盖率、失败数、耗时与字段完整率，严格区分样本抓取口径与平台官方总体规模。',
          '支持 Excel 导出、Chrome 插件辅助采集及 Basic Auth 安全门禁。'
        ]
      },
      stack: 'Python · FastAPI · Playwright · SQLite WAL · openpyxl · Docker · Railway',
      repo: null
    },
    {
      id: 'a-share-style',
      category: 'quant',
      year: '2026',
      role: { en: 'Independent Research & Dev', zh: '独立研究与开发' },
      title: {
        en: 'A-Share Market Style & Index-Enhancement Excess Study',
        zh: 'A 股市场风格与指数增强超额研究'
      },
      desc: {
        en: 'Configurable A-share index analytics pipeline comparing 20 / 60 / 120-day forward relative excess returns across rolling correlation, Beta, and market stress regimes, with offline reproducibility.',
        zh: '可配置的 A 股指数风格与超额分析流程，按市场压力状态比较未来 20 / 60 / 120 个交易日相对表现，支持离线复现与标准化 Markdown 报告输出。'
      },
      bullets: {
        en: [
          'Automates index ingestion, cleaning, excess return calculation, rolling correlation/Beta, and style-stress regime grouping.',
          'Generates standardized tables, figures, and Markdown reports for both default and extended index universes.'
        ],
        zh: [
          '自动化完成行情获取、清洗、超额收益、滚动相关性/Beta 与风格压力指标构建。',
          '支持默认与扩展指数池配置，以及跳过联网抓取后的完全离线复现。'
        ]
      },
      stack: 'Python · Pandas · NumPy · AkShare · SciPy · Matplotlib',
      repo: null
    },
    {
      id: 'arc-agi-3',
      category: 'systems',
      year: '2026',
      role: { en: 'Algorithm & Engineering', zh: '算法研究与工程实现' },
      title: {
        en: 'ARC-AGI-3 Hybrid Vision–Symbolic Agent (Kaggle)',
        zh: 'ARC-AGI-3 混合视觉—符号智能体（Kaggle）'
      },
      desc: {
        en: 'Hybrid visual perception, frame-diff motion tracking, symbolic state-graph planner, and VLM advisor achieving Top 15% (Rank 776 / 5,073), 25/25 local public games zero-crash, and LS20 7/7 in 321 steps.',
        zh: '融合结构化视觉感知、帧差运动识别、符号状态图规划与 VLM 顾问的混合智能体，获 Kaggle 最终排名前 15%（776 / 5,073），本地公开集 25 局零崩溃、LS20 321 步 7/7 通关。'
      },
      bullets: {
        en: [
          'Built active exploration, candidate rule extraction, policy router, JSONL trajectory recording, and offline replay evaluation.',
          'Added cache-pollution isolation and fallback degradation for submission stability.'
        ],
        zh: [
          '实现主动探索、候选规则提取、策略路由、JSONL 轨迹记录与离线回放评估工具。',
          '针对缓存污染、策略覆盖与提交链路问题设计隔离与降级机制。'
        ]
      },
      stack: 'Python · OpenCV · NumPy · VLM · Jupyter · Pytest',
      repo: null
    },
    {
      id: 'crossfire-car',
      category: 'systems',
      year: '2026',
      role: { en: 'Team Captain', zh: '项目队长' },
      title: {
        en: 'CrossFire Autonomous Car Visual Navigation',
        zh: '穿越火线智能车视觉导航算法'
      },
      desc: {
        en: 'Embedded C++/OpenCV visual navigation pipeline (Provincial First Prize & National Finalist) fusing HSV cone-channel geometry, PID steering, IMU heading compensation, and PCA9685 PWM control.',
        zh: '基于 C++ 与 OpenCV 的嵌入式视觉导航闭环（省赛一等奖、入围国赛），融合 HSV 锥桶通道决策、PID 转向、IMU 航向补偿与 PCA9685 舵机/电调/云台控制。'
      },
      bullets: {
        en: [
          'Groups cone ground-contact points into rows to filter safe lanes and obstacle corridors, falling back to conservative search when visibility drops.',
          'Includes frame-loss, black-barrier, and excessive-heading-error emergency stops plus UDP live parameter tuning and debug image telemetry.'
        ],
        zh: [
          '按锥桶接地点分排筛选安全通道与红色障碍走廊，无可靠通道时自动切换至保守搜索策略。',
          '加入摄像头失帧、黑色围板与航向偏差过大保护停车逻辑，配套 UDP 参数调试与调试图像输出。'
        ]
      },
      stack: 'C++ · OpenCV · PID · IMU · PCA9685 · UDP · Linux V4L2',
      repo: null
    },
    {
      id: 'visualinux',
      category: 'systems',
      year: '2026',
      role: { en: 'Course Replication', zh: '操作系统课程复现' },
      title: {
        en: 'Visualinux (EuroSys 2025) Course Replication',
        zh: 'Visualinux (EuroSys 2025) 操作系统课程复现'
      },
      desc: {
        en: 'Reproduced Visualinux on Linux 6.1.25 + QEMU + GDB across 20 textbook kernel views (60/60 verified snapshots, 17.9–530.4 ms extraction), with an honest ViewQL 10-target audit (7/10 original match, 6/10 strict ≥64-page threshold) and offline web demo.',
        zh: '在 Linux 6.1.25 + QEMU + GDB 环境复现 EuroSys 2025 论文 Visualinux，覆盖 20 个教材内核视图（3 轮 60/60 快照验证、提取耗时 17.9–530.4 ms）与离线交互演示，并如实记录 ViewQL 10 目标审计结果（7/10 原口径、6/10 严格 ≥64 页口径）。'
      },
      bullets: {
        en: [
          'Packaged an offline interactive demo (demo/index.html) inspecting 20 structured kernel views without requiring local QEMU setup.',
          'Documented ViewCL/ViewQL query definitions, extraction latencies, and strict audit discrepancies transparently.'
        ],
        zh: [
          '整理离线交互式网页演示（demo/index.html），无需本地启动内核即可浏览 20 个结构化教材视图。',
          '完整记录 ViewCL / ViewQL 查询定义、提取耗时与严格口径下的审计差异。'
        ]
      },
      stack: 'Linux 6.1.25 · QEMU · GDB · Python · C · ViewCL / ViewQL · HTML',
      repo: null
    },
    {
      id: 'pert-analyzer',
      category: 'systems',
      year: '2026',
      role: { en: 'Independent Dev', zh: '独立开发' },
      title: {
        en: 'PERT Project Analyzer',
        zh: 'PERT Project Analyzer 项目网络分析工具'
      },
      desc: {
        en: 'Layered Python + PySide6 desktop and CLI scheduler implementing three-point PERT estimation, DAG cycle detection, Kahn topological sort, critical path probability, and AOA/AON/Gantt charts up to 1,000 activities.',
        zh: '分层架构 Python + PySide6 桌面端与命令行工具，实现 PERT 三点估计、DAG 环检测、Kahn 拓扑排序、关键路径完工概率与最高千级活动规模的 AOA/AON/甘特图可视化。'
      },
      bullets: {
        en: [
          'Supports CSV/TXT/Excel/SQLite import, minimal dummy-activity AOA diagram construction, and JSON/CSV/Markdown/PNG export (v0.6-basic-gui).'
        ],
        zh: [
          '支持 CSV/TXT/Excel/SQLite 多源导入、最小 dummy activity 课件式 AOA 网络图生成与 JSON/CSV/Markdown/PNG 导出（v0.6-basic-gui）。'
        ]
      },
      stack: 'Python · PySide6 · SQLite · DAG · Graph Visualization',
      repo: null
    }
  ];

  const HONORS = [
    {
      title: {
        en: '8th Global Campus AI Algorithm Elite Competition (Algorithm Application Track)',
        zh: '第八届全球校园人工智能算法精英大赛（算法应用赛道）'
      },
      result: {
        en: 'Provincial First Prize · National Finalist',
        zh: '省赛一等奖，入围国赛'
      }
    },
    {
      title: {
        en: 'China Undergraduate Mathematical Contest in Modeling (CUMCM)',
        zh: '高教社杯全国大学生数学建模竞赛'
      },
      result: {
        en: 'Macau Regional National Recommendation · Paper published in 2026 IEEE-EEPS',
        zh: '澳门赛区推国；成果转化为论文，发表于 2026 IEEE-EEPS'
      }
    },
    {
      title: {
        en: 'Kaggle ARC Prize 2026 — ARC-AGI-3',
        zh: 'Kaggle ARC Prize 2026 - ARC-AGI-3'
      },
      result: {
        en: 'Top 15% (Rank 776 / 5,073)',
        zh: '最终排名前 15%（776 / 5,073）'
      }
    },
    {
      title: {
        en: 'Lanqiao Cup National Software & IT Professionals Contest (C/C++ Group B)',
        zh: '蓝桥杯全国软件和信息技术专业人才大赛（C/C++ 大学 B 组）'
      },
      result: {
        en: 'Second Prize, Macau Region',
        zh: '澳门赛区二等奖'
      }
    },
    {
      title: {
        en: 'Chinese Mathematics Competitions (CMC)',
        zh: '全国大学生数学竞赛'
      },
      result: {
        en: 'Third Prize, Guangdong Province',
        zh: '广东省三等奖'
      }
    }
  ];

  let currentLang = localStorage.getItem('zzj-lang') || 'en';
  let currentFilter = 'all';
  const openDetails = new Set();

  const langBtn = document.getElementById('lang-toggle');
  const themeBtn = document.getElementById('theme-toggle');
  const researchListEl = document.getElementById('research-list');
  const expListEl = document.getElementById('experience-list');
  const projectListEl = document.getElementById('project-list');
  const honorsListEl = document.getElementById('honors-list');
  const tabBtns = Array.from(document.querySelectorAll('.tab-btn'));

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
  }

  function applyStaticI18n() {
    document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (key === 'intro.bio') {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    });
    langBtn.textContent = currentLang === 'en' ? '中文' : 'EN';
  }

  function updateThemeButton() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (currentLang === 'zh') {
      themeBtn.textContent = isDark ? '浅色' : '深色';
    } else {
      themeBtn.textContent = isDark ? 'Light' : 'Dark';
    }
  }

  function renderResearch() {
    researchListEl.innerHTML = RESEARCH.map(item => {
      const isOpen = openDetails.has(item.id);
      const bulletsHtml = item.bullets[currentLang].map(b => `<li>${b}</li>`).join('');
      return `
        <article class="entry">
          <div class="entry-head">
            <h3 class="entry-title">${item.title[currentLang]}</h3>
            <span class="entry-year mono">${item.year}</span>
          </div>
          <div class="entry-sub">${item.meta[currentLang]}</div>
          <p class="entry-desc">${item.desc[currentLang]}</p>
          <div class="${isOpen ? '' : 'collapsed'}">
            <ul class="entry-details">${bulletsHtml}</ul>
            <div class="entry-stack mono">${item.stack}</div>
          </div>
          <div class="entry-actions">
            <button type="button" class="more-btn" data-toggle="${item.id}">${isOpen ? t('ui.less') : t('ui.more')}</button>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderExperience() {
    expListEl.innerHTML = EXPERIENCE.map(e => `
      <article class="exp-item">
        <div class="exp-head">
          <h3 class="exp-org">${e.org[currentLang]} <span class="exp-role">· ${e.role[currentLang]}</span></h3>
          <span class="exp-date mono">${e.date}</span>
        </div>
        <p class="exp-desc">${e.desc[currentLang]}</p>
      </article>
    `).join('');
  }

  function renderProjects() {
    const list = currentFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter(p => p.category === currentFilter);

    projectListEl.innerHTML = list.map(p => {
      const isOpen = openDetails.has(p.id);
      const bulletsHtml = p.bullets[currentLang].map(b => `<li>${b}</li>`).join('');
      const links = [];
      if (p.repo) links.push(`<a href="${p.repo}" target="_blank" rel="noopener noreferrer">${t('ui.code')}</a>`);
      if (p.live) links.push(`<a href="${p.live}" target="_blank" rel="noopener noreferrer">${t('ui.live')}</a>`);
      const linksHtml = links.length ? ` <span class="sep">/</span> ` + links.join(` <span class="sep">/</span> `) : '';

      return `
        <article class="entry">
          <div class="entry-head">
            <h3 class="entry-title">${p.title[currentLang]}</h3>
            <span class="entry-year mono">${p.year}</span>
          </div>
          <div class="entry-sub">${p.role[currentLang]}${linksHtml}</div>
          <p class="entry-desc">${p.desc[currentLang]}</p>
          <div class="${isOpen ? '' : 'collapsed'}">
            <ul class="entry-details">${bulletsHtml}</ul>
            <div class="entry-stack mono">${p.stack}</div>
          </div>
          <div class="entry-actions">
            <button type="button" class="more-btn" data-toggle="${p.id}">${isOpen ? t('ui.less') : t('ui.more')}</button>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderHonors() {
    honorsListEl.innerHTML = HONORS.map(h => `
      <li class="honor-item">
        <span class="honor-title">${h.title[currentLang]}</span>
        <span class="honor-result">${h.result[currentLang]}</span>
      </li>
    `).join('');
  }

  function renderAll() {
    applyStaticI18n();
    updateThemeButton();
    renderResearch();
    renderExperience();
    renderProjects();
    renderHonors();
  }

  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-toggle]');
    if (!btn) return;
    const id = btn.getAttribute('data-toggle');
    if (openDetails.has(id)) openDetails.delete(id);
    else openDetails.add(id);
    renderResearch();
    renderProjects();
  });

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      currentFilter = btn.getAttribute('data-filter');
      tabBtns.forEach(b => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderProjects();
    });
  });

  langBtn.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'zh' : 'en';
    localStorage.setItem('zzj-lang', currentLang);
    renderAll();
  });

  themeBtn.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('zzj-theme', 'light');
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('zzj-theme', 'dark');
    }
    updateThemeButton();
  });

  renderAll();
})();
