# 日报 · 2026-11-28

- 生成时间：2026-11-28T09:05:59+08:00
- 当次推荐总数：3
- 精读区：1
- 速读区：2

## 今日简报
今天从三项署名研究看过程替代的三个决策：Silva 等把学习限制在宿主可复用的冠层变量，Schneider 等用长窗口统计筛选少量候选过程项，Zheng 与 Riemer 等把粒子分辨教师的输出映射到粗模式实际能提供的输入。三篇分别给出适合先读的图或方法，以及可放进现有实验的对照。

## 精读区
1. [面向化学输送模型的简化冠层物理代理：GEOS-Chem 回嵌案例](/202611/28/codex-bbd56e6c9ff7-development-of-a-reduced-complexity-plant-canopy-physics-surrogate-model-fo) — 在同一组 WRF 驱动与排放下，对比原沉降方案、直接替代总 Vd、只替代一个冠层中间量三组。同步输出气孔贡献、独立通量窗口的偏差和整步 CPU 耗时。值得追问的是，跨植被或跨气象驱动时，气孔阻力的尺度对齐是否仍需重估。

## 速读区
1. [用集合卡尔曼反演从时间平均数据稀疏学习动力系统](/202611/28/codex-e31e75c2bc72-ensemble-kalman-inversion-for-sparse-learning-of-dynamical-systems-from-tim) — 给每条候选路径先加一个有物理范围的低维修正系数，在真实采样窗口积分模拟通量。固定前向调用预算，对比只拟合原始窗口与加入条件统计的稀疏反演，检查已知修正系数恢复误差和留站通量误差。可进一步追问什么统计组合能在有限集合下区分相关的过程项。
2. [用粒子分辨模拟与机理模式估计全球亚微米气溶胶混合态](/202611/28/codex-907bd8f768d9-estimating-submicron-aerosol-mixing-state-at-the-global-scale-with-machine) — 针对颗粒物方案制作训练输入与宿主变量的对应表，然后对比全输入模型与仅用实际接口可取得的输入模型。在同一粒径范围下整区留出，比较 Vd 和累计通量误差，尤其看湿度与组成分布超出常见条件时的差异。值得追问的是教师和宿主变量映射后，哪些输入组合最需要新增教师场景。

## 检索记录
不限发表年份，检索冠层代理、在线气候参数化、粒子分辨教师模型和时间平均资料反演。核对作者署名与公开出版记录。冠层论文读期刊主文，未复现代码。另两篇阅读原文摘要及涉及算法、图表和实验的相关章节，按速览标注。使用已核实的期刊 DOI 与预印本标识去重。个别候选的出版页面访问受限，采用机构公开存档核对可读内容。

- [检索来源 1](https://gmd.copernicus.org/articles/13/2569/2020/)
- [检索来源 2](https://www.samjsilva.com/publications)
- [检索来源 3](https://clima.caltech.edu/wp-content/uploads/2022/10/1-s2.0-S0021999122006210-main.pdf)
- [检索来源 4](https://climate-dynamics.org/publications/ensemble-kalman-inversion-for-sparse-learning-of-dynamical-systems-from-time-averaged-data/)
- [检索来源 5](https://arxiv.org/abs/2007.06175)
- [检索来源 6](https://agupubs.onlinelibrary.wiley.com/doi/10.1029/2020EA001500)
- [检索来源 7](https://nriemer.web.illinois.edu/research.html)
- [检索来源 8](https://jmlr.org/papers/v26/24-1014.html)
