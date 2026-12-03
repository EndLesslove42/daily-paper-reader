# 日报 · 2026-12-03

- 生成时间：2026-12-03T09:46:14+08:00
- 当次推荐总数：3
- 精读区：0
- 速读区：3

## 今日简报
今天从校准损失、采样算子和湿沉降诊断三个环节看粗尺度观测。三篇分别检验月尺度标签能约束哪些日尺度指标、对齐采样时间后还剩多少空间代表性误差，以及降水偏差会怎样影响对清除过程的判断。

## 精读区
- 本次无合适推荐。

## 速读区
1. [用月流量观测校准逐日降雨径流模型](/202612/03/codex-fe4c3efcf037-a-robust-approach-for-calibrating-a-daily-rainfall-runoff-model-to-monthly) — 对同一个短步长沉降模拟生成合成通量，构造短窗口监督、仅按月积分监督，以及按月监督并对难辨识的快过程保留模拟教师先验三组。保持输入和预算一致，分别比较留站月累计误差、独立高频事件峰值偏差和已知系数恢复误差。先用这组对照选择可以交给月观测更新的参数。
2. [如何分辨观测的空间与时间代表性误差](/202612/03/codex-16da7d087814-on-the-spatio-temporal-representativeness-of-observations) — 在同一站点逐步比较完整自然月格点平均、按真实有效时段聚合、按有效时段加土地覆盖权重聚合。分别计算各组分的留站月误差与参数更新方向，并将模拟得到的采样差值作为代表性误差的一项诊断。
3. [在区域在线耦合化学输送模式中联合模拟湿清除与液相化学](/202612/03/codex-b6b983876af3-an-advanced-scheme-for-wet-scavenging-and-liquid-phase-chemistry-in-a-regio) — 对同一湿沉降观测窗口同时诊断累计雨量、各离子累计量及同支持下的降水加权浓度。做气象方案与湿清除参数的双因素对照，按物种比较留站误差和参数恢复。沉降量与由同一采样数据计算的雨水浓度在损失中需考虑共享误差。

## 检索记录
检索了短步长模型与月尺度观测校准、气溶胶地面与遥感观测代表性，以及湿清除回嵌后与降水的联合验证。检索无发表年份限制，按 DOI 和讨论稿身份去重。水文论文采用出版商卷期日期，依据正式摘要和公开正文片段选读。

- [检索来源 1](https://www.sciencedirect.com/science/article/pii/S0022169420305898)
- [检索来源 2](https://api.crossref.org/works/10.1016/j.jhydrol.2020.125129)
- [检索来源 3](https://api.elsevier.com/content/article/doi/10.1016/j.jhydrol.2020.125129?httpAccept=application/json)
- [检索来源 4](https://acp.copernicus.org/articles/17/9761/2017/acp-17-9761-2017.html)
- [检索来源 5](https://acp.copernicus.org/articles/17/9761/2017/acp-17-9761-2017.pdf)
- [检索来源 6](https://acp.copernicus.org/articles/13/1177/2013/)
- [检索来源 7](https://acp.copernicus.org/articles/13/1177/2013/acp-13-1177-2013.pdf)
