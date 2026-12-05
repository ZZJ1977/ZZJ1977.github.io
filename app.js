(function () {
  const I18N = {
    en: {
      'nav.focus': 'Focus',
      'nav.work': 'Selected Work',
      'nav.honors': 'Honors',
      'nav.stack': 'Stack',
      'hero.kicker': 'MACAU UNIVERSITY OF SCIENCE AND TECHNOLOGY · B.S. COMPUTER SCIENCE & TECHNOLOGY (2024–2028)',
      'hero.lead': 'Working at the intersection of <strong>Explainable &amp; Trustworthy AI</strong>, <strong>Quantitative &amp; DeFi Mechanism Research</strong>, and <strong>Full-Stack AI &amp; Systems Engineering</strong>. I build reproducible research pipelines and production software, with an emphasis on statistical rigor, adversarial auditing, and reporting honest empirical boundaries.',
      'hero.portfolio': 'Portfolio ↗',
      'focus.title': 'Research & Engineering Focus',
      'focus.meta': '03 DOMAINS',
      'focus.xai.title': 'Explainable & Trustworthy AI',
      'focus.xai.desc': 'Variance reduction and statistical bounds for Shapley value estimation, model-aware background stratification, and conformal auditing for low-precision optimistic LLM inference.',
      'focus.quant.title': 'Quantitative & DeFi Mechanism Research',
      'focus.quant.desc': 'C++17 LOB execution simulation, adversarial DeFi OFA information disclosure and certification gating, look-ahead bias auditing, and walk-forward fund screening.',
      'focus.eng.title': 'Full-Stack AI & Systems Engineering',
      'focus.eng.desc': 'Production full-stack platforms, multi-model LLM routing, sharded analytics backends, resilient crawlers, async media pipelines, and kernel visualization workflows.',
      'work.title': 'Selected Research & Projects',
      'filter.all': 'All',
      'filter.research': 'Research',
      'filter.quant': 'Quant & Finance',
      'filter.fullstack': 'AI & Full-Stack',
      'filter.systems': 'Competitions & Systems',
      'honors.title': 'Honors & Competitions',
      'honors.meta': '05 RECORDS',
      'stack.title': 'Technical Stack',
      'stack.meta': 'TOOLS & RUNTIME',
      'stack.lang': 'Languages',
      'stack.ml': 'ML / XAI / Quant',
      'stack.backend': 'Backend & Data',
      'stack.frontend': 'Frontend & Infra',
      'footer.updated': 'Updated 2026-12',
      'ui.details.show': 'Details +',
      'ui.details.hide': 'Hide −',
      'ui.repo': 'Repository ↗',
      'ui.live': 'Live ↗',
      'ui.items': 'ITEMS',
      'cat.research': 'Research',
      'cat.quant': 'Quant & Finance',
      'cat.fullstack': 'AI & Full-Stack',
      'cat.systems': 'Competitions & Systems'
    },
    zh: {
      'nav.focus': '方向',
      'nav.work': '代表项目',
      'nav.honors': '竞赛荣誉',
      'nav.stack': '技术栈',
      'hero.kicker': '澳门科技大学（MUST）· 计算机科学与技术（2024–2028）',
      'hero.lead': '聚焦 <strong>可解释与可信 AI</strong>、<strong>量化与 DeFi 机制研究</strong> 及 <strong>全栈 AI 与系统工程</strong>。注重可复现实验设计、对抗与前视偏差审查、端到端工程落地，以及对方法适用边界与负结果的诚实汇报。',
      'hero.portfolio': '作品集 ↗',
      'focus.title': '研究与工程方向',
      'focus.meta': '03 个领域',
      'focus.xai.title': '可解释与可信人工智能',
      'focus.xai.desc': '面向 Shapley 值估计的方差缩减与统计边界、模型感知分层背景采样，以及低精度乐观 LLM 推理的共形审计机制。',
      'focus.quant.title': '量化与 DeFi 机制研究',
      'focus.quant.desc': 'C++17 限价订单簿执行模拟、单池对抗 DeFi 订单流拍卖信息披露与认证门控、前视偏差审查及 Walk-Forward 基金筛选。',
      'focus.eng.title': '全栈 AI 与系统工程',
      'focus.eng.desc': '生产级全栈协作与多模态平台、多模型路由、分片消息洞察后台、韧性公开数据采集、异步音视频链路与内核可视化复现。',
      'work.title': '代表科研与工程项目',
      'filter.all': '全部',
      'filter.research': '科研',
      'filter.quant': '量化与金融',
      'filter.fullstack': 'AI 产品与全栈',
      'filter.systems': '竞赛与系统',
      'honors.title': '竞赛与荣誉',
      'honors.meta': '05 项记录',
      'stack.title': '技术栈',
      'stack.meta': '语言与基础设施',
      'stack.lang': '编程语言',
      'stack.ml': '机器学习 / XAI / 量化',
      'stack.backend': '后端与数据',
      'stack.frontend': '前端与部署',
      'footer.updated': '更新于 2026-12',
      'ui.details.show': '展开细节 +',
      'ui.details.hide': '收起 −',
      'ui.repo': '查看仓库 ↗',
      'ui.live': '在线演示 ↗',
      'ui.items': '项',
      'cat.research': '科研',
      'cat.quant': '量化与金融',
      'cat.fullstack': 'AI 产品与全栈',
      'cat.systems': '竞赛与系统'
    }
  };

  const PROJECTS = [
    {
      id: 'dual-calscale-signedz',
      category: 'research',
      year: '2026',
      role: { en: 'Independent Research', zh: '独立研究与开发' },
      title: {
        en: 'Dual-CalScale-SignedZ: Directional Tolerance-Budget Attacks & Auditing for Low-Precision Optimistic LLM Inference',
        zh: 'Dual-CalScale-SignedZ：低精度乐观 LLM 推理的方向性容忍预算攻击与审计'
      },
      summary: {
        en: 'Demonstrates 100% single-step BF16/FP16 directional bypass against 42-quantile tolerance envelopes and introduces a conformal fixed-pair margin auditor.',
        zh: '揭示针对 42 分位容忍包络的 100% 单步 BF16/FP16 方向性绕过攻击，并提出基于固定配对一阶边界与三路分裂共形校准的审计方法。'
      },
      metrics: [
        '100% bypass vs. TAO 42-q',
        '≤5% benign FPR / 100% det.',
        '10–20% Stage-1 overhead'
      ],
      bullets: {
        en: [
          'Evaluated on Qwen2.5-7B-Instruct (A100-80GB) and Qwen3-1.7B (Apple M4) across MMLU, BoolQ, and 200-sample UCI SMS Spam triage, raising malicious FNR from 13–14% to 86–87% unconditional / 100% selective.',
          'Proposed Dual-CalScale-SignedZ combining a fixed-pair First-Order Margin Bound with 3-way split-conformal calibration: ≤5% benign FPR and 100% detection across dense, sparse, single-block, Adam, and selective bypasses.',
          'Restored 13–14% triage FNR under p=1 auditing, or reduced verifier overhead to 10–20% under p=5–10% Stage-1 gating; packaged with a 44-page manuscript and freeze-audited reproducibility archive.'
        ],
        zh: [
          '在 Qwen2.5-7B-Instruct（A100-80GB）与 Qwen3-1.7B（Apple M4）上覆盖 MMLU、BoolQ 及 200 样本 UCI SMS Spam 分诊，验证单步方向性绕过可将恶意漏报率从 13–14% 推高至无条件 86–87% / 选择性 100%。',
          '提出 Dual-CalScale-SignedZ，结合固定配对一阶边界与三路分裂共形校准：良性误报率 ≤5%，对稠密、稀疏、单块、Adam 及选择性绕过均实现 100% 检出。',
          '在 p=1 全量审计下将分诊漏报率恢复至 13–14%，在 p=5–10% 一阶段门控下将验证开销降至 10–20%，配套 44 页论文手稿与冻结审计复现包。'
        ]
      },
      tech: ['Python', 'PyTorch', 'CUDA / MPS', 'Conformal Prediction', 'LaTeX'],
      repo: null,
      expanded: true
    },
    {
      id: 'defi-ofa',
      category: 'research',
      year: '2026',
      role: { en: 'Independent Research', zh: '独立研究与开发' },
      title: {
        en: 'Multi-Victim Information Disclosure in Single-Pool Adversarial DeFi OFAs',
        zh: '单池对抗 DeFi 订单流拍卖（OFA）的多受害者信息披露与认证门控'
      },
      summary: {
        en: 'Exact multi-tick Uniswap V3 certification, optimal 2^m−1 subset ordering analysis, and zero-ML physical gating validated via zero-mock Ethereum mainnet replay.',
        zh: '建立多 tick Uniswap V3 精确认证、最优 2^m−1 子集排序分析与零机器学习物理门控机制，并通过零模拟以太坊主网回放验证。'
      },
      metrics: [
        '0.000% revert (90,000 MC)',
        '+286.9% (+1.128 bps, 5bps)',
        '7,078 mainnet swaps replay'
      ],
      bullets: {
        en: [
          'Derived exact multi-tick Uniswap V3 execution certification achieving 0.000% revert across 90,000 Monte Carlo runs, compared to 56.13–66.30% revert for the prior lower-bound-only formula.',
          'Showed optimal 2^m−1 subset ordering yields +286.9% attack profit (+1.128 bps, 95% CI [+0.237, +2.524]) on real 5 bps V3 pools (369 batches; 0.000 bps on 30 bps pools) over 4 volatility-selected mainnet days (7,078 Top-5 swaps, 2,771 decoded slippages).',
          'Honestly reported neural persuasion M1_MinMass(20) failure (−0.114 bps median net welfare in Regime A), replacing it with zero-ML physical gating and one-sided Conservative_Grid_DP in a 34-page manuscript.'
        ],
        zh: [
          '推导多 tick Uniswap V3 精确执行认证，在 90,000 次蒙特卡洛运行中实现 0.000% 回滚率，对比既有仅下界公式的 56.13–66.30% 回滚率。',
          '基于 4 个波动率筛选主网日（7,078 笔 Top-5 兑换、2,771 笔解码滑点）零模拟回放，证明最优 2^m−1 子集排序在真实 5 bps 池（369 批次）产生 +286.9% 攻击收益（+1.128 bps，95% CI [+0.237, +2.524]；30 bps 池为 0.000 bps）。',
          '如实报告神经说服基线 M1_MinMass(20) 在 Regime A 中净福利中位数为 −0.114 bps 的失效结果，转而采用零 ML 物理门控与单侧 Conservative_Grid_DP，形成 34 页完整手稿。'
        ]
      },
      tech: ['Python', 'Uniswap V3 / SwapMath', 'Dynamic Programming', 'Mainnet Replay', 'LaTeX'],
      repo: null,
      expanded: true
    },
    {
      id: 'mass-shap',
      category: 'research',
      year: '2026',
      role: { en: 'Independent Research', zh: '独立研究与开发' },
      title: {
        en: 'MASS: Model-Aware Stratified Background Sampling for Monte Carlo SHAP',
        zh: 'MASS：面向蒙特卡洛 SHAP 估计的模型感知分层背景采样'
      },
      summary: {
        en: 'Unified kernel analysis of background compression vs. stratified resampling for interventional SHAP, with an adaptive estimator that reduces variance under equal call budgets.',
        zh: '基于模型诱导核统一分析背景压缩与分层重抽样，提出在同等调用预算下显著降低蒙特卡洛 SHAP 估计方差的自适应算法。'
      },
      metrics: [
        '0.52 / 0.44 / 0.49× rel. MSE (40 datasets)',
        '0.54 / 0.41 / 0.45× (32 confirm sets)',
        '2 external KEEL lockboxes'
      ],
      bullets: {
        en: [
          'Analyzed background compression (non-vanishing MMD² bias) vs. independent stratified resampling (unbiased, 1/n within-stratum variance) via the model-induced kernel k_φ(b, b\').',
          'Designed MASS to estimate background attribution profiles within an explicit preparation budget, cluster in attribution space, allocate proportionally, and auto-fallback via independent pilots.',
          'Explicitly documented regime boundaries: fixed small-background deterministic explainers still favor compression, and inner-noise-dominated models trigger safe fallback.'
        ],
        zh: [
          '通过模型诱导核 k_φ(b, b\') 统一刻画固定子集压缩（非零 MMD² 偏差）与独立分层重抽样（无偏且将层内 k-means 目标转为 1/n 方差项）。',
          '提出 MASS 算法：在显式准备预算内估计背景归因画像、归因空间聚类并按比例分配采样，结合独立 Pilot 在低背景方差或近全量扫描时自动回退。',
          '明确披露适用边界：固定小背景确定性解释器仍更适合压缩，内层噪声主导场景自动触发安全回退。'
        ]
      },
      tech: ['Python', 'PyTorch', 'SHAP', 'scikit-learn', 'NumPy', 'LaTeX'],
      repo: null,
      expanded: true
    },
    {
      id: 'groupproof',
      category: 'fullstack',
      year: '2026',
      role: { en: 'Team Lead', zh: '项目组长' },
      title: {
        en: 'GroupProof — Course Group Collaboration & Governance Platform',
        zh: 'GroupProof 课程小组协作与治理平台'
      },
      summary: {
        en: 'Production full-stack academic project governance platform with Student, Teacher 5-Hub, and Admin workbenches, GitHub/Feishu bridges, contribution attribution v2, and AI 7-chapter closing reports.',
        zh: '全栈课程小组协作与过程证明平台，覆盖学生端、教师 5-Hub 与管理三端工作台、GitHub/飞书桥接、贡献度归因 v2 与 AI 7 章节结题报告导出。'
      },
      metrics: [
        'Student / Teacher 5-Hub / Admin',
        'PG18 pgvector + Celery',
        'Alembic 0047 + Railway prod'
      ],
      bullets: {
        en: [
          'Led full-stack evolution from V1 prototype to production: Next.js 15 + React 19 + FastAPI + PostgreSQL 18 (pgvector) + Redis + Celery (Alembic 0047), covering Student, Teacher 5-Hub, and Admin User 360 workbenches.',
          'Built GitHub sync and Feishu group bridge with automatic evidence snapshots, Git author alias merging, CSV dry-run bulk import, AI latency diagnostics, and read-only cross-module permission boundaries.',
          'Implemented task-anchored cross-task code attribution v2 and an AI-authored 7-chapter report generator (vector SVG/CJK charts, 3-batch anti-truncation, dual-model fallback, PDF/DOCX export).'
        ],
        zh: [
          '统筹从 V1 前端原型推进至生产版本：Next.js 15 + React 19 + FastAPI + PostgreSQL 18（pgvector）+ Redis + Celery（Alembic 0047），覆盖学生端、教师 5-Hub 与管理端用户 360。',
          '打通 GitHub 同步与飞书群桥接，实现自动证据生成、成员实名与 Git 别名归并、CSV 批量预检导入、AI 失败诊断与延迟分位监控及跨模块只读权限隔离。',
          '迭代贡献度分析工作台 v2 与 AI 7 章节结题报告导出（纯矢量/高 DPI 中文图表、3 批次防截断、双模型回退与后台守护线程防 502 超时），并部署至 Railway 生产环境。'
        ]
      },
      tech: ['Next.js 15', 'React 19', 'TypeScript', 'FastAPI', 'PG18 pgvector', 'Redis', 'Celery', 'Playwright', 'Railway'],
      repo: 'https://github.com/ZZJ1977/groupproof',
      live: 'https://groupproof-production-production.up.railway.app',
      expanded: true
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
      summary: {
        en: 'Reproducible institutional execution simulator combining a compiled C++17/pybind11 LOB matching engine, OFI/depth-imbalance microstructure, Almgren-Chriss, and look-ahead bias audits.',
        zh: '面向机构大单执行成本的可复现研究平台，集成 C++17/pybind11 限价订单簿撮合引擎、OFI/深度失衡微观结构、Almgren-Chriss 与前视偏差回归测试。'
      },
      metrics: [
        'C++17 / pybind11 LOB engine',
        '201,600 stress-test runs',
        '30 A-share stocks × 76 days'
      ],
      bullets: {
        en: [
          'Extended the minute-level TWAP/VWAP/POV/Smart-TWAP simulator with a compiled C++17 / pybind11 limit order book (LOB) matching engine, OFI/depth-imbalance/queue microstructure features, and Almgren-Chriss optimal execution.',
          'Audited Smart-TWAP slicing logic, identified indirect future-information leakage from full-day normalization, replaced it with causal remaining-time allocation, and added look-ahead regression tests.',
          'Ran 201,600 stress-test simulations with stock-day clustered Bootstrap OOS evaluation; found Smart-TWAP had no stable advantage over TWAP/VWAP and characterized trade-offs across market regime, order size, slippage, and completion rate.'
        ],
        zh: [
          '在分钟级 TWAP/VWAP/POV/Smart-TWAP 模拟器基础上扩展编译型 C++17 / pybind11 限价订单簿（LOB）撮合引擎、OFI/深度失衡/队列微观结构特征与 Almgren-Chriss 最优执行模型。',
          '审查 Smart-TWAP 拆单逻辑，发现全天归一化引入的间接未来信息风险，改为基于剩余时间与剩余数量的因果分配并补充前视回归测试。',
          '基于 30 只 A 股、76 个交易日完成 201,600 条压力测试与股票—交易日聚类 Bootstrap 评估；客观结论显示 Smart-TWAP 相对 TWAP/VWAP 无稳定优势，并系统拆解滑点与完成率权衡。'
        ]
      },
      tech: ['C++17', 'pybind11', 'Python', 'Pandas', 'NumPy', 'Almgren-Chriss', 'Streamlit'],
      repo: null,
      expanded: false
    },
    {
      id: 'fund-ranking',
      category: 'quant',
      year: '2026',
      role: { en: 'Independent Research & Dev', zh: '独立研究与开发' },
      title: {
        en: 'Mutual-Fund Risk–Return Evaluation & Quantitative Screening System',
        zh: '公募基金风险收益评价与量化筛选系统'
      },
      summary: {
        en: 'End-to-end fund analytics platform from AkShare NAV ingestion and quality gating to multi-factor scoring, LIME explanations, Walk-Forward validation, and report export.',
        zh: '从真实基金净值获取、质量准入、多因子评分、LIME 局部解释到 Walk-Forward 样本外验证与报告导出的完整研究系统。'
      },
      metrics: [
        '100 screened → 55 retained',
        'Walk-Forward OOS',
        'LIME factor diagnostics'
      ],
      bullets: {
        en: [
          'Implemented aggressive/balanced/conservative investor profiles, factor correlation diagnostics, portfolio constraints, and rebalancing analysis.',
          'Screened 100 equity/hybrid funds down to 55 qualified funds; documented historical Top-10 vs. equal-weight Sharpe and drawdown differences while explicitly separating historical evaluation from return forecasting.'
        ],
        zh: [
          '实现激进/平衡/稳健投资者画像、因子相关性诊断、LIME 局部解释、Walk-Forward 样本外验证、组合约束与再平衡分析。',
          '在 100 只候选基金中准入保留 55 只对比；明确区分历史风险收益评价与未来收益预测，并在报告中披露因子冗余与样本限制。'
        ]
      },
      tech: ['Python', 'FastAPI', 'SQLite', 'AkShare', 'Pandas', 'scikit-learn'],
      repo: 'https://github.com/ZZJ1977/fund-ranking-system',
      expanded: false
    },
    {
      id: 'lumina-ai',
      category: 'fullstack',
      year: '2026',
      role: { en: 'Product / Full-Stack (Team)', zh: '产品与全栈开发（团队项目）' },
      title: {
        en: 'Lumina AI — Multimodal Character & UGC Content Platform (+ Standalone Admin)',
        zh: 'Lumina AI 多模态角色与 UGC 内容平台（含独立管理后台）'
      },
      summary: {
        en: 'Production-deployed multimodal character and UGC platform split into a Next.js 15 main app, standalone Admin app, and FastAPI async backend across 7 business domains.',
        zh: '生产部署的多模态角色与 UGC 内容平台，拆分为 Next.js 15 主站、独立管理后台与 FastAPI 异步后端，覆盖 7 大业务域。'
      },
      metrics: [
        '7 domains / 24 PG tables',
        '5-provider AIRouter',
        'Workers + Docker CI/CD'
      ],
      bullets: {
        en: [
          'Architected 7 business domains (Identity, Character, Chat, Bond, Content, Social, Async) across 24 PostgreSQL tables with SQLAlchemy 2.0 Async and Redis.',
          'Integrated multi-model AIRouter spanning DeepSeek, Claude, Wanxiang, Doubao, and Seedance alongside Google/Telegram OAuth.',
          'Shipped split production deployments (main Next.js 15 / React 19 app, standalone Admin app, and FastAPI API) via Docker multi-stage builds, GitHub Actions CI/CD, and Cloudflare Workers (OpenNext).'
        ],
        zh: [
          '围绕 Identity、Character、Chat、Bond、Content、Social、Async 7 大业务域设计 24 张 PostgreSQL 数据表，采用 SQLAlchemy 2.0 Async 与 Redis。',
          '接入覆盖 DeepSeek、Claude、万相、豆包与 Seedance 的多模型 AIRouter，并支持 Google / Telegram OAuth 认证。',
          '完成主站（Next.js 15 / React 19）、独立管理后台与 FastAPI 服务分离部署，配套 Docker 多阶段构建、GitHub Actions CI/CD 与 Cloudflare Workers（OpenNext）。'
        ]
      },
      tech: ['Next.js 15', 'React 19', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Redis', 'Cloudflare Workers', 'Docker'],
      repo: null,
      expanded: false
    },
    {
      id: 'dancevideo',
      category: 'fullstack',
      year: '2026',
      role: { en: 'Backend Intern (Team)', zh: '后端开发实习（团队项目）' },
      title: {
        en: 'DanceVideo — AI Video & Short-Drama Creation Platform',
        zh: 'DanceVideo AI 视频与短剧创作平台'
      },
      summary: {
        en: 'Production AI video & short-drama backend plus C-end Seedance workbench (dancevideoToC), R2V-first short-drama pipeline, BytePlus VOD upscale fallback, and Face Mosaic worker integration.',
        zh: 'AI 视频与短剧创作平台后端及 C 端 Seedance 工作台（dancevideoToC），涵盖 R2V 优先短剧链路、BytePlus VOD 超分回退、Face Mosaic Worker 集成与 Decimal 计费。'
      },
      metrics: [
        'R2V-first short-drama',
        'VOD + local upscale fallback',
        'Decimal billing + R2'
      ],
      bullets: {
        en: [
          'Maintained production API stability, account-scoped chat persistence, Seedream endpoint fallbacks, shared asset libraries, and KissMe internal media bridging.',
          'Extended into dancevideoToC (C-end standalone Seedance workbench on Cloudflare Workers + Railway) with an R2V-first short-drama workflow (script → episodes → character/scene/prop assets → clip video) and native Face Mosaic worker integration.',
          'Integrated BytePlus VOD super-resolution with automatic local upscale fallback and direct Cloudflare R2 uploads; developed unified Decimal usage billing with Alembic migrations.'
        ],
        zh: [
          '负责线上服务维护、账号级对话持久化、Seedream 端点容灾回退、共享素材库建设与 KissMe 内部媒体桥接。',
          '扩展至 C 端独立 Seedance 工作台（dancevideoToC，Cloudflare Workers + Railway），实现 R2V 优先短剧流水线（剧本→分集→角色/场景/道具资产→片段成片）并原生集成 Face Mosaic 打码 Worker。',
          '接入 BytePlus VOD 视频超分并实现导入失败时的本地回退与 R2 直传；开发基于 Decimal 的统一用量计费模块与 Alembic 迁移。'
        ]
      },
      tech: ['Python', 'FastAPI', 'PostgreSQL', 'Alembic', 'Cloudflare R2 / Workers', 'FFmpeg', 'BytePlus VOD'],
      repo: null,
      expanded: false
    },
    {
      id: 'kissme-insight',
      category: 'fullstack',
      year: '2026',
      role: { en: 'Data Platform Dev (Team)', zh: '数据平台与分析后台开发' },
      title: {
        en: 'KissMe Insight — Data Analytics & Conversation Intelligence',
        zh: 'KissMe Insight 数据洞察后台'
      },
      summary: {
        en: 'Read-only user 360, consumption trend, and semantic conversation analytics workbench operating over ~41.9M messages across 128 shards with optional ClickHouse OLAP.',
        zh: '面向约 4,190 万条消息（128 分片）的只读数据洞察后台，支持用户 360、消费趋势、可选 ClickHouse OLAP 与 2.5s 轮询异步会话语义分析。'
      },
      metrics: [
        '~41.9M msgs / 128 shards',
        'ClickHouse OLAP + Redis',
        '2.5s async semantic polling'
      ],
      bullets: {
        en: [
          'Built User 360, chat history, character preference, consumption trend, and purchase analytics modules with Beijing 08:00 day-boundary alignment.',
          'Designed session-first lookup routing via CRC32(conversation_id) % 128 across ~41.9M sharded messages, paired with Redis caching and optional ClickHouse OLAP acceleration.',
          'Converted translation, summarization, intent, and satisfaction analyses into cached async background jobs with 2.5s polling, read-only guards, and schema contract validation.'
        ],
        zh: [
          '开发用户 360、聊天记录、角色偏好、消费趋势与购买分析模块，并维护北京时间早 8 点日切口径与时区查询。',
          '针对约 4,190 万条分片消息实现先定位会话、再通过 CRC32(conversation_id) % 128 路由读取，结合 Redis 双层缓存与可选 ClickHouse OLAP 加速。',
          '将翻译、摘要、意图与需求满足度分析转为带缓存与 2.5s 异步轮询的后台任务，落实只读访问、敏感审计与 Schema 契约校验。'
        ]
      },
      tech: ['React', 'TypeScript', 'Vite', 'ECharts', 'FastAPI', 'MySQL', 'ClickHouse', 'Redis'],
      repo: null,
      expanded: false
    },
    {
      id: 'face-mosaic',
      category: 'fullstack',
      year: '2026',
      role: { en: 'Independent Full-Stack', zh: '独立全栈开发' },
      title: {
        en: 'Face Mosaic — Automated Video Privacy Pipeline',
        zh: 'Face Mosaic 视频隐私处理工具'
      },
      summary: {
        en: 'Streaming video face-anonymization system combining CenterFace detection, Norfair tracking, scene-change re-detection, and crash-recoverable async workers.',
        zh: '结合 CenterFace 检测、Norfair 跟踪、场景切换重检与 FFmpeg 流式处理的自动视频人脸打码系统。'
      },
      metrics: [
        'Streaming H.264/AAC',
        'Crash-recoverable worker',
        'User-level isolation'
      ],
      bullets: {
        en: [
          'Combined CenterFace detection, Norfair multi-object tracking, scene-change re-detection, and scale-adaptive mosaic to reduce missed detections and jitter.',
          'Implemented async job queue, standalone worker, progress tracking, crash recovery, remote URL import, and object-storage upload retry.',
          'Streamed H.264/AAC via FFmpeg preserving duration, aspect ratio, orientation, and audio without loading full videos into memory; covered critical boundaries with regression tests.'
        ],
        zh: [
          '结合 CenterFace 检测、Norfair 多目标跟踪、场景切换重检与自适应马赛克，降低漏检与抖动。',
          '实现异步任务队列、独立 Worker、进度追踪、崩溃恢复、用户级数据隔离、远程导入与对象存储上传重试。',
          '通过 FFmpeg 流式处理 H.264/AAC，保留原片时长、画幅、方向与音轨，并覆盖 URL 安全、权限边界与任务恢复回归测试。'
        ]
      },
      tech: ['Python', 'FastAPI', 'OpenCV', 'CenterFace', 'Norfair', 'FFmpeg', 'Next.js', 'SQLite'],
      repo: null,
      expanded: false
    },
    {
      id: 'ai-roleplay',
      category: 'fullstack',
      year: '2026',
      role: { en: 'Full-Stack Dev (Team)', zh: '全栈开发（团队项目）' },
      title: {
        en: 'AI Roleplay Configuration & Streaming Chat Platform',
        zh: 'AI 角色扮演配置与流式聊天平台'
      },
      summary: {
        en: 'Multi-character SSE streaming dialogue engine with modular prompt assembly, state-machine triggers, cross-turn repetition control, and multi-provider routing.',
        zh: '多角色流式 AI 对话系统，支持模块化提示词组装、状态机事件触发、跨轮重复去重与多模型路由适配。'
      },
      metrics: [
        'Cross-turn dedup',
        'Multi-provider routing',
        'SSE streaming + tracing'
      ],
      bullets: {
        en: [
          'Built modular prompt assembly, character configuration, state-machine notifications, topic triggers, and context token budgeting.',
          'Implemented cross-turn repeated phrase detection, similarity filtering, and consecutive-response deduplication for long dialogues.',
          'Integrated OpenRouter-compatible, Anthropic-style, and Seed model routing with authentication, SSE streaming, runtime tracing, and regression tests.'
        ],
        zh: [
          '参与模块化提示词组装、角色配置、状态机通知、话题事件触发与上下文 Token 控制。',
          '实现跨轮重复短语检测、相似度判断与连续回复去重，改善长对话重复问题。',
          '参与 OpenRouter、Anthropic 风格接口与 Seed 模型路由适配，维护认证、SSE 流式输出与回归测试。'
        ]
      },
      tech: ['React', 'TypeScript', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'SSE'],
      repo: null,
      expanded: false
    },
    {
      id: 'creator-radar',
      category: 'fullstack',
      year: '2026',
      role: { en: 'Independent Full-Stack', zh: '独立全栈开发' },
      title: {
        en: 'Creator Radar — Resilient Public Creator Index Crawler',
        zh: 'Creator Radar 韧性公开创作者索引采集系统'
      },
      summary: {
        en: 'Railway-deployed FastAPI + Playwright Chromium crawler with SQLite WAL per-target checkpoints, SSRF/private-IP DNS guards, and field-level quality labels.',
        zh: '部署于 Railway 的 FastAPI + Playwright Chromium 公开数据采集服务，支持 SQLite WAL 断点续采、SSRF 私有 IP 拦截与字段级质量标注。'
      },
      metrics: [
        '454 Linkin.Love (0 fail)',
        '244 Rubii (18.9% char cov.)',
        'SSRF guard + SQLite WAL'
      ],
      bullets: {
        en: [
          'Implemented bounded public traversal with SQLite WAL per-target checkpoints, Basic Auth, SSRF/private-IP DNS guards across main and subrequests, openpyxl Excel export, and unit/API/extension tests.',
          'Verified runs (2026-07-29): Linkin.Love 454 creators / 24,122 reported characters (0 page failures, 100% field coverage, 66.5/min); Rubii 244 creators (0 page failures, 100% follower / 18.9% character coverage).',
          'Explicitly tags every record with complete/partial/failed field-level quality labels and distinguishes observed sample coverage from full platform population.'
        ],
        zh: [
          '实现有界公开页面遍历、SQLite WAL 单目标断点续采、Basic Auth、覆盖主请求与子请求的 SSRF/私有 IP DNS 防护、openpyxl Excel 导出及单元/API/扩展测试。',
          '2026-07-29 实测运行：Linkin.Love 采集 454 位创作者 / 24,122 个公开角色（0 页面失败，100% 字段覆盖，66.5 条/分）；Rubii 采集 244 位创作者（0 页面失败，100% 粉丝覆盖 / 18.9% 角色覆盖）。',
          '对每条记录标注 complete/partial/failed 字段级质量标签，并在报告中严格区分可观测样本覆盖与平台全量规模。'
        ]
      },
      tech: ['Python', 'FastAPI', 'Playwright', 'SQLite WAL', 'openpyxl', 'Chrome Extension', 'Docker', 'Railway'],
      repo: null,
      expanded: false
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
      summary: {
        en: 'Hybrid visual perception, frame-diff motion analysis, symbolic state-graph planning, and VLM advisor achieving 25/25 public games zero-crash and LS20 7/7 in 321 steps.',
        zh: '融合结构化视觉感知、帧差运动分析、符号状态图规划与 VLM 顾问的混合智能体，在 25 个公开游戏中零崩溃运行并在 321 步内完成 LS20 7/7。'
      },
      metrics: [
        '25 public games 0-crash',
        'LS20 7/7 in 321 steps',
        'Rank 776 / 5,073'
      ],
      bullets: {
        en: [
          'Built structured visual perception, frame-difference analysis, object motion recognition, state graph construction, and candidate rule extraction.',
          'Implemented active exploration, symbolic planner, VLM advisor, policy router, and offline JSONL trajectory replay evaluation.',
          'Verified 25/25 local public games with zero crashes (LS20 7/7 solved in 321 steps; recorded leaderboard rank 776 / 5,073), with cache-pollution isolation and fallback degradation.'
        ],
        zh: [
          '构建结构化视觉感知、帧差分析、对象运动识别、状态图与候选规则提取流程。',
          '实现主动探索、符号规划、VLM 顾问、策略路由、JSONL 轨迹记录与离线回放评估。',
          '本地 25 个公开游戏实现零崩溃运行（LS20 在 321 步内完成 7/7；榜单记录排名 776 / 5,073），并针对缓存污染与提交链路设计隔离降级机制。'
        ]
      },
      tech: ['Python', 'OpenCV', 'NumPy', 'VLM', 'Jupyter', 'Pytest'],
      repo: null,
      expanded: false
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
      summary: {
        en: 'Configurable A-share index analytics pipeline comparing 20/60/120-day forward relative returns across rolling correlation, Beta, and market stress regimes.',
        zh: '可配置的 A 股指数风格与超额分析流程，按市场压力状态比较未来 20/60/120 个交易日相对表现。'
      },
      metrics: [
        '20 / 60 / 120d horizons',
        'Rolling Beta & stress',
        'Offline reproducible'
      ],
      bullets: {
        en: [
          'Automated index ingestion, cleaning, excess return computation, rolling correlation/Beta, and style-stress indicator construction.',
          'Generated standardized tables, charts, and Markdown research reports with offline reproducibility mode.'
        ],
        zh: [
          '构建 A 股指数获取、清洗、相对超额、滚动相关性、滚动 Beta 与风格压力指标分析流程。',
          '按市场压力状态对比 20/60/120 日表现，支持默认/扩展指数池配置与跳过联网抓取的离线复现。'
        ]
      },
      tech: ['Python', 'Pandas', 'NumPy', 'AkShare', 'SciPy', 'Matplotlib'],
      repo: null,
      expanded: false
    },
    {
      id: 'visualinux',
      category: 'systems',
      year: '2026',
      role: { en: 'Course Replication', zh: '操作系统课程复现' },
      title: {
        en: 'Visualinux (EuroSys 2025) Course Replication',
        zh: 'Visualinux (EuroSys 2025) 课程复现'
      },
      summary: {
        en: 'Replication of Visualinux on Linux 6.1.25 + QEMU + GDB with 20 textbook kernel views (60/60 snapshot checks), 17.9–530.4 ms extraction traces, and an honest ViewQL audit.',
        zh: '基于 Linux 6.1.25 + QEMU + GDB 复现 EuroSys 2025 论文 Visualinux，覆盖 20 个教材内核视图（60/60 快照核验）、17.9–530.4 ms 实测提取延迟及 ViewQL 诚实审计。'
      },
      metrics: [
        '60/60 snapshot checks',
        '17.9–530.4 ms QEMU extract',
        'ViewQL 7/10 & 6/10 audit'
      ],
      bullets: {
        en: [
          'Reproduced 20 textbook kernel views on Linux 6.1.25 + QEMU + GDB with 60/60 snapshot checks verified across 3 rounds and measured QEMU extraction latency of 17.9–530.4 ms.',
          'Conducted an honest 10-target ViewQL audit reporting 7/10 original matches and 6/10 under a strict ≥64-page threshold, alongside an offline interactive web demo.'
        ],
        zh: [
          '在 Linux 6.1.25 + QEMU + GDB 环境中复现 20 个教材内核视图，完成 3 轮共 60/60 次快照一致性校验，实测 QEMU 提取耗时 17.9–530.4 ms。',
          '对 10 个 ViewQL 目标进行诚实审计：原始口径匹配 7/10，严格 ≥64 页阈值下匹配 6/10，并打包发布离线交互网页演示。'
        ]
      },
      tech: ['Linux 6.1.25', 'QEMU', 'GDB', 'ViewCL / ViewQL', 'Python', 'C'],
      repo: 'https://github.com/ZZJ1977/visualinux-replication',
      expanded: false
    },
    {
      id: 'pert-analyzer',
      category: 'systems',
      year: '2026',
      role: { en: 'Independent Dev', zh: '独立开发（软件工程课设）' },
      title: {
        en: 'PERT Project Analyzer — Network Scheduling Desktop Tool',
        zh: 'PERT Project Analyzer 项目网络分析桌面工具'
      },
      summary: {
        en: 'Layered Python + PySide6 PERT analyzer with DAG cycle detection, Kahn topological sort, critical path probability, AOA/AON/Gantt visualization, and scale examples up to 1,000 activities.',
        zh: '分层架构 Python + PySide6 桌面端工具，实现 PERT 三点估计、DAG 环检测、关键路径概率、AOA/AON/甘特图可视化，支持多达 1,000 项活动的规模示例。'
      },
      metrics: [
        'Up to 1,000 activities',
        'DAG + Kahn topo-sort',
        'AOA / AON / Gantt + GUI'
      ],
      bullets: {
        en: [
          'Implemented PERT three-point estimation, DAG validation, cycle detection, forward/backward pass (ES/EF/LS/LF/Slack), and normal-approximation completion probabilities.',
          'Supported CSV/TXT/Excel/SQLite import, minimal dummy-activity AOA diagram generation, JSON/CSV/Markdown/PNG export (v0.6-basic-gui), and benchmark scale examples up to 1,000 activities.'
        ],
        zh: [
          '实现 PERT 三点估计、DAG 依赖校验与环检测、Kahn 拓扑排序、正/逆向推导、关键路径识别与完工概率计算。',
          '支持 CSV/TXT/Excel/SQLite 多源导入、最小 dummy activity 课件式 AOA/AON 网络图与甘特图生成、多格式导出（v0.6-basic-gui）及最高 1,000 项活动的规模示例。'
        ]
      },
      tech: ['Python', 'PySide6', 'SQLite', 'DAG', 'Graph Visualization'],
      repo: null,
      expanded: false
    },
    {
      id: 'crossfire-car',
      category: 'systems',
      year: '2026',
      role: { en: 'Team Captain', zh: '算法应用赛项目队长' },
      title: {
        en: 'CrossFire Autonomous Car Visual Navigation Algorithm',
        zh: '穿越火线智能车视觉导航算法'
      },
      summary: {
        en: 'Embedded C++/OpenCV visual navigation pipeline fusing cone-channel geometry, PID steering, IMU heading compensation, and fail-safe stop control.',
        zh: '基于 C++ 与 OpenCV 的嵌入式视觉导航闭环，融合锥桶通道决策、PID 转向、IMU 航向补偿与保护停车逻辑。'
      },
      metrics: [
        'C++ / OpenCV / V4L2',
        'PID + IMU fusion',
        'UDP telemetry & logs'
      ],
      bullets: {
        en: [
          'Built HSV color segmentation, cone contour extraction, ground-contact row grouping, obstacle-corridor filtering, and conservative search fallback.',
          'Fused visual lateral error (PID) with IMU heading compensation to drive steering, ESC, and gimbal PWM via PCA9685, with frame-loss and boundary fail-safes.'
        ],
        zh: [
          '构建 HSV 颜色分割、锥桶轮廓提取、接地点分排、安全通道筛选与无可靠通道时的保守搜索策略。',
          '使用 PID 融合 IMU 航向补偿输出 PCA9685 舵机/电调/云台 PWM，加入失帧与黑板保护停车及 UDP 参数调试。'
        ]
      },
      tech: ['C++', 'OpenCV', 'PID', 'IMU', 'PCA9685', 'UDP', 'Linux V4L2'],
      repo: null,
      expanded: false
    }
  ];

  const HONORS = [
    {
      title: {
        en: '8th Global Campus AI Algorithm Elite Competition (Algorithm Application Track)',
        zh: '第八届全球校园人工智能算法精英大赛（算法应用赛道）'
      },
      award: {
        en: 'Provincial First Prize · National Finalist',
        zh: '省赛一等奖，入围国赛'
      }
    },
    {
      title: {
        en: 'China Undergraduate Mathematical Contest in Modeling (CUMCM)',
        zh: '高教社杯全国大学生数学建模竞赛'
      },
      award: {
        en: 'Macau Regional National Recommendation · Paper published in 2026 IEEE-EEPS',
        zh: '澳门赛区推国；成果转化为论文，发表于 2026 IEEE-EEPS'
      }
    },
    {
      title: {
        en: 'Kaggle ARC Prize 2026 — ARC-AGI-3',
        zh: 'Kaggle ARC Prize 2026 - ARC-AGI-3'
      },
      award: {
        en: 'Top 15% (Rank 776 / 5,073)',
        zh: '最终排名前 15%（776 / 5,073）'
      }
    },
    {
      title: {
        en: 'Lanqiao Cup National Software & IT Professionals Contest (C/C++ Group B)',
        zh: '蓝桥杯全国软件和信息技术专业人才大赛（C/C++ 程序设计大学 B 组）'
      },
      award: {
        en: 'Second Prize (Macau Region)',
        zh: '澳门赛区二等奖'
      }
    },
    {
      title: {
        en: 'Chinese Mathematics Competitions (CMC)',
        zh: '全国大学生数学竞赛'
      },
      award: {
        en: 'Third Prize (Guangdong Province)',
        zh: '广东省三等奖'
      }
    }
  ];

  let currentLang = localStorage.getItem('zzj-lang') || 'en';
  let currentFilter = 'all';
  const expandedState = new Map(PROJECTS.map(p => [p.id, p.expanded]));

  const langBtn = document.getElementById('lang-toggle');
  const themeBtn = document.getElementById('theme-toggle');
  const projectListEl = document.getElementById('project-list');
  const projectCountEl = document.getElementById('project-count');
  const honorsListEl = document.getElementById('honors-list');
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
  }

  function applyStaticI18n() {
    document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (key === 'hero.lead') {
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

  function renderProjects() {
    const filtered = currentFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter(p => p.category === currentFilter);

    projectCountEl.textContent = currentLang === 'zh'
      ? `${filtered.length} ${t('ui.items')}`
      : `${String(filtered.length).padStart(2, '0')} ${t('ui.items')}`;

    projectListEl.innerHTML = filtered.map(p => {
      const isExpanded = expandedState.get(p.id);
      const metricsHtml = p.metrics.map(m => `<span class="metric-chip font-mono">${m}</span>`).join('');
      const bulletsHtml = p.bullets[currentLang].map(b => `<li>${b}</li>`).join('');
      const techHtml = p.tech.map(tk => `<span class="tech-tag font-mono">${tk}</span>`).join('');
      const liveHtml = p.live
        ? `<a href="${p.live}" target="_blank" rel="noopener noreferrer" class="action-link font-mono">${t('ui.live')}</a>`
        : '';
      const repoHtml = p.repo
        ? `<a href="${p.repo}" target="_blank" rel="noopener noreferrer" class="action-link font-mono">${t('ui.repo')}</a>`
        : '';

      return `
        <article class="project-card" data-id="${p.id}">
          <div class="project-top">
            <div class="project-title-wrap">
              <h3 class="project-title">${p.title[currentLang]}</h3>
              <span class="project-cat font-mono">${t('cat.' + p.category)}</span>
            </div>
            <div class="project-meta font-mono">${p.role[currentLang]} · ${p.year}</div>
          </div>
          <p class="project-summary">${p.summary[currentLang]}</p>
          <div class="project-metrics">${metricsHtml}</div>
          <ul class="project-bullets ${isExpanded ? '' : 'details-collapsed'}">${bulletsHtml}</ul>
          <div class="project-footer">
            <div class="tech-tags">${techHtml}</div>
            <div class="project-actions">
              ${liveHtml}
              ${repoHtml}
              <button type="button" class="toggle-details-btn font-mono" data-toggle="${p.id}">
                ${isExpanded ? t('ui.details.hide') : t('ui.details.show')}
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderHonors() {
    if (!honorsListEl) return;
    honorsListEl.innerHTML = HONORS.map((h, i) => `
      <div class="honors-row">
        <div class="honors-idx font-mono">${String(i + 1).padStart(2, '0')}</div>
        <div class="honors-name">${h.title[currentLang]}</div>
        <div class="honors-award font-mono">${h.award[currentLang]}</div>
      </div>
    `).join('');
  }

  projectListEl.addEventListener('click', e => {
    const btn = e.target.closest('[data-toggle]');
    if (!btn) return;
    const id = btn.getAttribute('data-toggle');
    expandedState.set(id, !expandedState.get(id));
    renderProjects();
  });

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      currentFilter = btn.getAttribute('data-filter');
      filterBtns.forEach(b => {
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
    applyStaticI18n();
    updateThemeButton();
    renderProjects();
    renderHonors();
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

  applyStaticI18n();
  updateThemeButton();
  renderProjects();
  renderHonors();
})();
