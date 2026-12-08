# 日报 · 2026-12-08

- 生成时间：2026-12-08T09:59:46+08:00
- 当次推荐总数：3
- 精读区：3
- 速读区：0

## 今日简报
今天选读三篇，分别看浓度对沉降速度的敏感性、气溶胶代理模块如何实现物理约束，以及少量新工况数据下该更新哪些网络层。三项研究的诊断目标各不相同，分别提供了可用于化学输送模式的对照试验。

## 精读区
1. [干沉降方案选择怎样影响全球近地面臭氧模拟](/202612/08/codex-6fc382237ad9-importance-of-dry-deposition-parameterization-choice-in-global-simulations) — 先以原 CMAQ 为基线，对干沉降、排放和垂直混合分别做小扰动，并按站点真实窗口计算浓度与累计通量的响应。优先保留对沉降敏感且能与其他扰动响应区分的观测组合。在候选区域用正负扰动复核，或追问局部掩膜试验会怎样改变论文中的敏感区排名。
2. [气溶胶微物理代理中守恒与非负约束的权衡](/202612/08/codex-40a6b68993da-physics-informed-learning-of-aerosol-microphysics) — 在相同 CMAQ 时间步和 CPU 配置下，对比原方案、Vd 非负约束的代理，以及由有限体积更新统一给出浓度减量和沉降增量的代理。检查大气质量损失与地表累计增量的闭合残差、极端步的负值次数和整模耗时。若约束冲突，可追问预算补全分量在不同季节或模态下如何选取才稳健。
3. [二维湍流闭合的跨工况迁移应重训哪些网络层](/202612/08/codex-c1047019d0e6-explaining-the-physics-of-transfer-learning-in-data-driven-turbulence-model) — 在同一站点、月份和物种留出规则下，比较完全冻结、只校准输出尺度、只调整某一物理分支和全量微调。尽量让局部方案的可训练参数量接近，报告真实窗口的沉降误差、在线浓度漂移以及未观测物种的偏差。可追问只有窗口积分而缺少局地高频标签时，作者的谱诊断会选取哪些中间量。

## 速读区
- 本次无合适推荐。

## 检索记录
从导师及课题组的公开论文目录出发，查了臭氧沉降敏感性、气溶胶过程替代、气候参数校准和湍流闭合迁移，未限制发表年份。正式版和可核实预印本均纳入去重，三篇均核对正文的方法与图表。湍流论文采用期刊排版全文核对图号，另查了预印本。

- [检索来源 1](https://www.samjsilva.com/publications)
- [检索来源 2](https://acp.copernicus.org/articles/19/14365/2019/)
- [检索来源 3](https://acp.copernicus.org/preprints/acp-2019-429/acp-2019-429.pdf)
- [检索来源 4](https://climate-analytics-lab.github.io/publications/)
- [检索来源 5](https://www.cambridge.org/core/journals/environmental-data-science/article/physicsinformed-learning-of-aerosol-microphysics/C468660D2AEE8E25DC3BF507517FF91A)
- [检索来源 6](https://arxiv.org/abs/2207.11786)
- [检索来源 7](https://geosci.uchicago.edu/people/pedram-hassanzadeh/)
- [检索来源 8](https://pmc.ncbi.nlm.nih.gov/articles/PMC9991455/pdf/)
- [检索来源 9](https://arxiv.org/abs/2206.03198)
