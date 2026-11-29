# 日报 · 2026-11-29

- 生成时间：2026-11-29T09:54:25+08:00
- 当次推荐总数：3
- 精读区：0
- 速读区：3

## 今日简报
今天三篇分别讨论在线差异能否重复、跨宿主移植的计算与物理代价，以及怎样把学习限制在可解释的物理接口。比较代理时，建议在相同初始和边界条件下同时记录完成率、期间通量和浓度误差、整步耗时，再到留出地区或极端工况重复同一对照。

## 精读区
- 本次无合适推荐。

## 速读区
1. [用百量级集合检验机器学习参数化的在线表现](/202611/29/codex-8da32a9de666-navigating-the-noise-bringing-clarity-to-ml-parameterization-design-with-o) — 先为当前模型与一个轻量基线安排相同种子和相同气象窗口的成对回嵌。记录模拟完成率、首个异常时刻、累计沉降和浓度偏差，再用留出的气象条件复验。可进一步追问哪些早期诊断量能筛查后期漂移，减少完整积分次数。
2. [将机器学习中尺度涡参数化移植到海洋环流模式并评估](/202611/29/codex-5295795eba50-implementation-and-evaluation-of-a-machine-learned-mesoscale-eddy-parameter) — 把原物理沉降、当前网络 CPU 推理、轻量替代和可用的 GPU 批推理放在同一算例上做计时，再以固定误差容限比较整步耗时。值得追问的是，针对部署减少卷积邻域或模型宽度后，在线预算是否比离线误差更早退化。
3. [嵌入物理不变性的飓风边界层次网格应力模型及离线检验](/202611/29/codex-577f4f69d66a-invariance-embedded-machine-learning-models-for-sub-grid-scale-stress-in-me) — 若考虑给沉降开条件分支，先用宿主可取得的物理状态做门控，只预测某条物理路径的受限修正。对比无门控的同容量模型，在整段留出事件中按通量贡献加权统计漏检和累计沉降误差。后续可追问门控错误接入数值求解后，如何与系数范围的影响分开。

## 检索记录
不限发表年份，检索混合气候模型的大集合回嵌、海洋闭合跨宿主移植，以及飓风边界层的不变性约束。以期刊署名及公开出版目录、院系记录确认研究归属。三篇均核对期刊摘要和所引图表或方法的段落，未通读全文，按速览标注。飓风论文的在线结果与学位研究分开处理。期刊和已核实的预印本合并去重。

- [检索来源 1](https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2024MS004551)
- [检索来源 2](https://arxiv.org/abs/2309.16177)
- [检索来源 3](https://m2lines.github.io/publications/)
- [检索来源 4](https://agupubs.onlinelibrary.wiley.com/doi/10.1029/2023MS003697)
- [检索来源 5](https://arxiv.org/abs/2303.00962)
- [检索来源 6](https://zanna-researchteam.github.io/publication/)
- [检索来源 7](https://onlinelibrary.wiley.com/doi/10.1002/fld.70097?af=R)
- [检索来源 8](https://arxiv.org/abs/2504.14473)
- [检索来源 9](https://my3.my.umbc.edu/groups/me/events/154292)
