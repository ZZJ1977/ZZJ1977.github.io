(function () {
  const I18N = {
    en: {
      'nav.focus': 'Focus',
      'nav.work': 'Selected Work',
      'nav.stack': 'Stack',
      'hero.kicker': 'MACAU UNIVERSITY OF SCIENCE AND TECHNOLOGY · UNDERGRADUATE',
      'hero.lead': 'Working at the intersection of <strong>Explainable AI (XAI)</strong>, <strong>Quantitative Research</strong>, and <strong>Full-Stack AI Systems</strong>. I build reproducible research pipelines and production software, with an emphasis on statistical rigor, causal auditing, and reporting honest empirical boundaries.',
      'hero.portfolio': 'Portfolio Demos ↗',
      'focus.title': 'Research & Engineering Focus',
      'focus.meta': '03 DOMAINS',
      'focus.xai.title': 'Explainable AI & Sampling',
      'focus.xai.desc': 'Variance reduction and statistical bounds for Shapley value estimation, model-aware background stratification, and regime-dependent applicability auditing.',
      'focus.quant.title': 'Quantitative & Financial Research',
      'focus.quant.desc': 'Institutional execution simulation, look-ahead bias auditing, clustered bootstrap stress-testing, and walk-forward risk–return evaluation on real market data.',
      'focus.eng.title': 'AI Systems & Data Engineering',
      'focus.eng.desc': 'Production full-stack platforms, streaming LLM orchestration, sharded analytics backends, async media pipelines, and automated verification workflows.',
      'work.title': 'Selected Research & Projects',
      'filter.all': 'All',
      'filter.research': 'Research & XAI',
      'filter.quant': 'Quant & Data',
      'filter.fullstack': 'AI Systems & Full-Stack',
      'filter.systems': 'Tools & Systems',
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
      'ui.items': 'ITEMS',
      'cat.research': 'Research & XAI',
      'cat.quant': 'Quant & Data',
      'cat.fullstack': 'AI & Full-Stack',
      'cat.systems': 'Tools & Systems'
    },
    zh: {
      'nav.focus': '方向',
      'nav.work': '代表项目',
      'nav.stack': '技术栈',
      'hero.kicker': '澳门科技大学（MUST）· 本科在读',
      'hero.lead': '聚焦 <strong>可解释人工智能（XAI）</strong>、<strong>金融量化研究</strong> 与 <strong>全栈 AI 系统工程</strong>。注重可复现实验设计、因果与前视偏差审查、端到端工程落地，以及对实验边界与负结果的诚实汇报。',
      'hero.portfolio': '作品集演示 ↗',
      'focus.title': '研究与工程方向',
      'focus.meta': '03 个领域',
      'focus.xai.title': '可解释机器学习（XAI）',
      'focus.xai.desc': '面向 Shapley 值估计的方差缩减与采样理论、模型感知分层背景采样，以及方法适用边界的实证审计。',
      'focus.quant.title': '量化与金融数据研究',
      'focus.quant.desc': '机构大单执行模拟、前视信息泄露排查、聚类 Bootstrap 压力测试与真实行情下的 Walk-Forward 样本外验证。',
      'focus.eng.title': 'AI 系统与全栈工程',
      'focus.eng.desc': '生产级全栈协作/创作平台、流式多模型路由与状态机编排、分片消息分析后台与异步音视频处理链路。',
      'work.title': '代表科研与工程项目',
      'filter.all': '全部',
      'filter.research': '科研与 XAI',
      'filter.quant': '量化与数据',
      'filter.fullstack': 'AI 系统与全栈',
      'filter.systems': '工具与系统',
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
      'ui.items': '项',
      'cat.research': '科研与 XAI',
      'cat.quant': '量化与数据',
      'cat.fullstack': 'AI 与全栈',
      'cat.systems': '工具与系统'
    }
  };

  const PROJECTS = [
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
      id: 'institutional-exec',
      category: 'quant',
      year: '2026',
      role: { en: 'Independent Research & Dev', zh: '独立研究与开发' },
      title: {
        en: 'Institutional Execution Algorithm Lab',
        zh: '机构交易执行算法实验平台'
      },
      summary: {
        en: 'Reproducible institutional execution simulator implementing TWAP, VWAP, POV, and Smart-TWAP with minute-level matching, TCA, and look-ahead bias regression tests.',
        zh: '面向机构大单执行成本搭建可复现研究平台，实现 TWAP/VWAP/POV/Smart-TWAP、分钟级撮合、TCA 与前视偏差回归测试。'
      },
      metrics: [
        '201,600 stress-test runs',
        '30 A-share stocks × 76 days',
        'Clustered Bootstrap OOS'
      ],
      bullets: {
        en: [
          'Audited Smart-TWAP slicing logic, identified indirect future-information leakage from full-day normalization, replaced it with causal remaining-time allocation, and added look-ahead regression tests.',
          'Ran rolling out-of-sample evaluation with stock-day clustered Bootstrap across order-size and market-impact regimes.',
          'Empirical finding: Smart-TWAP showed no stable advantage over TWAP/VWAP; characterized trade-offs across market regime, order size, price slippage, and completion rate.'
        ],
        zh: [
          '审查 Smart-TWAP 拆单逻辑，发现全天归一化引入的间接未来信息风险，改为基于剩余时间与剩余数量的因果分配并补充前视回归测试。',
          '基于 30 只 A 股、76 个交易日及多档订单规模/冲击场景完成 201,600 条压力测试与股票—交易日聚类 Bootstrap 评估。',
          '客观结论：Smart-TWAP 相对 TWAP/VWAP 无稳定优势，进一步拆解了市场状态、订单规模、价格表现与完成率之间的权衡。'
        ]
      },
      tech: ['Python', 'Pandas', 'NumPy', 'Statistical Simulation', 'Streamlit'],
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
        en: 'Production full-stack academic project governance platform with Student/Teacher/Admin workbenches, GitHub/Feishu bridges, contribution attribution v2, and AI 7-chapter closing reports.',
        zh: '全栈课程小组协作与过程证明平台，覆盖学生/教师/管理三端工作台、GitHub/飞书桥接、贡献度归因 v2 与 AI 7 章节结题报告导出。'
      },
      metrics: [
        '3 role workbenches',
        'GitHub + Feishu sync',
        'PG16 + Railway Staging tested'
      ],
      bullets: {
        en: [
          'Led full-stack evolution from V1 prototype to real-API production: Next.js + FastAPI + PostgreSQL + Redis, including Admin User 360, CSV dry-run bulk import, AI latency diagnostics, and integration health.',
          'Built GitHub sync and Feishu group bridge with automatic evidence snapshots, Git author alias merging, and read-only cross-module permission boundaries.',
          'Implemented task-anchored cross-task code attribution v2 and an AI-authored 7-chapter report generator (vector SVG/CJK charts, 3-batch anti-truncation, dual-model fallback, PDF/DOCX export).'
        ],
        zh: [
          '统筹从 V1 前端原型推进至真实 API 驱动的生产版本，覆盖学生端、教师端与专属管理后台（用户 360、CSV 批量预检导入、AI 失败诊断与延迟分位、过程证明与集成健康监控）。',
          '打通 GitHub 同步与飞书群桥接，实现自动证据生成、成员实名与 Git 别名归并、群聊预览及跨模块只读权限隔离。',
          '迭代贡献度分析工作台 v2 与 AI 7 章节结题报告导出（纯矢量/高 DPI 中文图表、3 批次防截断、双模型回退与后台守护线程防 502 超时），完成 PG16 与 Railway Staging 压测发布。'
        ]
      },
      tech: ['Next.js', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker', 'Playwright', 'Railway'],
      repo: 'https://github.com/ZZJ1977/groupproof',
      expanded: true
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
      id: 'dancevideo',
      category: 'fullstack',
      year: '2026',
      role: { en: 'Backend Intern (Team)', zh: '后端开发实习（团队项目）' },
      title: {
        en: 'DanceVideo — AI Video & Short-Drama Creation Platform',
        zh: 'DanceVideo AI 视频创作平台'
      },
      summary: {
        en: 'Production AI video & short-drama backend covering shared asset libraries, KissMe media bridge, BytePlus VOD super-resolution with local fallback, and Decimal usage billing.',
        zh: 'AI 视频与短剧创作平台后端：共享素材库、KissMe 内部媒体桥接、BytePlus VOD 超分与本地回退、Decimal 精确计费。'
      },
      metrics: [
        'Decimal precision billing',
        'VOD + local upscale fallback',
        'Production maintenance'
      ],
      bullets: {
        en: [
          'Maintained production API stability, account-scoped chat persistence, and Seedream image-generation endpoint fallbacks.',
          'Built shared asset library (upload, filter, soft-delete, panel backfill), KissMe internal media bridge, and short-drama script/character/scene/shot pipelines with per-episode/shot durations.',
          'Integrated BytePlus VOD super-resolution with automatic local upscale fallback and direct Cloudflare R2 uploads; developed unified Decimal billing with Alembic migrations.'
        ],
        zh: [
          '负责后期维护与迭代，保障线上稳定运行、账号级对话持久化及 Seedream 等端点容灾回退。',
          '建设共享素材库并打通 KissMe 内部媒体桥接；参与短剧创作平台建设，支持剧本/角色/场景/分镜及单集与分镜时长自定义。',
          '接入 BytePlus VOD 视频超分并实现导入失败时的本地回退与 R2 直传；开发基于 Decimal 的统一用量计费模块与数据库迁移。'
        ]
      },
      tech: ['Python', 'FastAPI', 'PostgreSQL', 'Alembic', 'Cloudflare R2', 'FFmpeg', 'BytePlus VOD'],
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
        en: 'Read-only user 360, consumption trend, and semantic conversation analytics workbench operating over 128-way sharded message tables.',
        zh: '面向大规模分片消息表的只读数据洞察后台，支持用户 360、消费趋势、角色偏好与异步会话语义分析。'
      },
      metrics: [
        '128-shard CRC32 routing',
        'Beijing 08:00 day boundary',
        'Read-only + audit checks'
      ],
      bullets: {
        en: [
          'Built User 360, chat history, character preference, consumption trend, and purchase analytics modules with Beijing 08:00 day-boundary alignment.',
          'Designed session-first lookup routing via CRC32(conversation_id) % 128 over large sharded message tables.',
          'Converted translation, summarization, intent, and satisfaction analyses into cached async background jobs with polling, read-only guards, and schema contract validation.'
        ],
        zh: [
          '开发用户 360、聊天记录、角色偏好、消费趋势与购买分析模块，并维护北京时间早 8 点日切口径与时区查询。',
          '针对大规模分片消息表，实现先定位会话、再通过 CRC32(conversation_id) % 128 路由消息表的读取方案。',
          '实现翻译、摘要、意图与需求满足度分析的后台任务化、缓存与轮询机制，落实只读访问、敏感审计与 Schema 契约校验。'
        ]
      },
      tech: ['React', 'TypeScript', 'Vite', 'ECharts', 'FastAPI', 'MySQL', 'Redis'],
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
      id: 'arc-agi-3',
      category: 'research',
      year: '2026',
      role: { en: 'Algorithm & Engineering', zh: '算法研究与工程实现' },
      title: {
        en: 'ARC-AGI-3 Hybrid Vision–Symbolic Agent (Kaggle)',
        zh: 'ARC-AGI-3 混合视觉—符号智能体（Kaggle）'
      },
      summary: {
        en: 'Hybrid visual perception, frame-diff motion analysis, symbolic state-graph planning, and VLM advisor with offline JSONL replay evaluation.',
        zh: '融合结构化视觉感知、帧差运动分析、符号状态图规划与 VLM 顾问的混合智能体及离线回放评测工具。'
      },
      metrics: [
        'Rank 776 / 5,073',
        'JSONL replay evaluator',
        'Fault isolation & fallback'
      ],
      bullets: {
        en: [
          'Built structured visual perception, frame-difference analysis, object motion recognition, state graph construction, and candidate rule extraction.',
          'Implemented active exploration, symbolic planner, VLM advisor, policy router, and offline trajectory replay evaluation.',
          'Engineered cache-pollution isolation and fallback degradation for submission reliability.'
        ],
        zh: [
          '构建结构化视觉感知、帧差分析、对象运动识别、状态图与候选规则提取流程。',
          '实现主动探索、符号规划、VLM 顾问、策略路由、JSONL 轨迹记录与离线回放评估。',
          '针对缓存污染、策略覆盖与提交链路问题设计隔离与降级机制。'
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
      id: 'pert-analyzer',
      category: 'systems',
      year: '2026',
      role: { en: 'Independent Dev', zh: '独立开发（软件工程课设）' },
      title: {
        en: 'PERT Project Analyzer — Network Scheduling Desktop Tool',
        zh: 'PERT Project Analyzer 项目网络分析桌面工具'
      },
      summary: {
        en: 'Layered Python + PySide6 PERT analyzer with DAG cycle detection, Kahn topological sort, critical path probability, and AOA/AON/Gantt visualization.',
        zh: '分层架构 Python + PySide6 桌面端工具，实现 PERT 三点估计、DAG 环检测、关键路径概率与 AOA/AON/甘特图可视化。'
      },
      metrics: [
        'DAG + Kahn topo-sort',
        'AOA / AON / Gantt',
        'CLI + PySide6 GUI'
      ],
      bullets: {
        en: [
          'Implemented PERT three-point estimation, DAG validation, cycle detection, forward/backward pass (ES/EF/LS/LF/Slack), and normal-approximation completion probabilities.',
          'Supported CSV/TXT/Excel/SQLite import, minimal dummy-activity AOA diagram generation, and JSON/CSV/Markdown/PNG export (v0.6-basic-gui).'
        ],
        zh: [
          '实现 PERT 三点估计、DAG 依赖校验与环检测、Kahn 拓扑排序、正/逆向推导、关键路径识别与完工概率计算。',
          '支持 CSV/TXT/Excel/SQLite 多源导入、最小 dummy activity 课件式 AOA/AON 网络图与甘特图生成，以及多格式导出（v0.6-basic-gui）。'
        ]
      },
      tech: ['Python', 'PySide6', 'SQLite', 'DAG', 'Graph Visualization'],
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
        en: 'Course replication of Visualinux featuring an offline interactive demo, 20 textbook kernel views, ViewCL/ViewQL definitions, and QEMU empirical traces.',
        zh: '复现 EuroSys 2025 论文 Visualinux，包含离线交互演示、20 个教材内核视图、ViewCL / ViewQL 与 QEMU 实测数据。'
      },
      metrics: [
        '20 textbook views',
        'ViewCL / ViewQL',
        'QEMU empirical traces'
      ],
      bullets: {
        en: [
          'Reproduced kernel data-structure visualization workflows with ViewCL / ViewQL and QEMU runtime captures.',
          'Packaged an offline interactive web demo covering 20 structured textbook views for inspection without local kernel setup.'
        ],
        zh: [
          '复现基于 ViewCL / ViewQL 与 QEMU 实测数据的 Linux 内核数据结构可视化流程。',
          '整理并发布包含 20 个教材视图的离线交互演示。'
        ]
      },
      tech: ['Linux Kernel', 'QEMU', 'ViewCL / ViewQL', 'Interactive Web Demo'],
      repo: 'https://github.com/ZZJ1977/visualinux-replication',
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

  let currentLang = localStorage.getItem('zzj-lang') || 'en';
  let currentFilter = 'all';
  const expandedState = new Map(PROJECTS.map(p => [p.id, p.expanded]));

  const langBtn = document.getElementById('lang-toggle');
  const themeBtn = document.getElementById('theme-toggle');
  const projectListEl = document.getElementById('project-list');
  const projectCountEl = document.getElementById('project-count');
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
})();
