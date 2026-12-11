# 日报 · 2026-12-11

- 生成时间：2026-12-11T10:04:56+08:00
- 当次推荐总数：3
- 精读区：3
- 速读区：0

## 今日简报
三篇论文分别给出约束源项、学习闭合和跨尺度检验的例子。卫星 NO₂ 可先约束排放，再用站点湿沉降做独立评估。单柱试验用时间平均廓线校准嵌入的卷入闭合。化学场降尺度把粗细网格均值的一致性直接写进输出层。

## 精读区
1. [用时间平均廓线在线学习单柱模式的云卷入与卷出闭合](/202612/11/codex-c5b3fb642c2d-online-learning-of-entrainment-closures-in-a-hybrid-machine-learning-parame) — 选少数沉降过程系数做无梯度试验。固定相同前向预算和采样窗口，比较只用累计通量、加入独立浓度、以及进一步按协方差加权三组。用整站留出检验各物种累计偏差，再用有高频数据的站点检验日变化。可追问团队在压缩统计量时如何保留低方差但对过程参数敏感的方向。
2. [用卫星二氧化氮约束排放，再独立检验硝酸盐湿沉降](/202612/11/codex-8f4e86f898c5-global-deposition-of-total-reactive-nitrogen-oxides-from-1996-to-2014-const) — 做排放基线与卫星约束排放，各自交叉原湿沉降与扰动后的湿沉降。对同一观测窗口计算硝酸盐湿沉降、降水量和降水浓度，按 wet-only 与 bulk 分开报告，留出一个网络作检验。可向作者追问先验季节性固定时，如何排除季节性降水误差被吸收到排放修正。
3. [用可微输出层保持化学场的粗细网格一致性](/202612/11/codex-034ca08a34f5-downscaling-atmospheric-chemistry-simulations-with-physically-consistent-de) — 用细格通量的面积积分作参考，比较粗格均匀分配、按地表类型分配和可微的粗格通量约束层。先在合成一致输入检验聚合残差，再用独立粗格模拟检验偏差传播。同步报告留出子格误差和月累计量。可追问团队遇到粗细模拟存在结构偏差时，如何确定应保留或放宽哪一个粗格约束。

## 速读区
- 本次无合适推荐。

## 检索记录
从导师及团队的公开发表目录检索卫星反演、湿沉降独立评价、单柱模式在线反演和化学场降尺度，未限制年份。核对研究正文、图表及可确认的预印本，与历史台账去重。三篇分别评估模式链条、单柱耦合和离线重构，证据范围在各篇详述。

- [检索来源 1](https://climate-dynamics.org/group-publications/)
- [检索来源 2](https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2024MS004485)
- [检索来源 3](https://clima.caltech.edu/wp-content/uploads/2024/05/christopoulos_et_al_james-.pdf)
- [检索来源 4](https://www.samjsilva.com/publications)
- [检索来源 5](https://gmd.copernicus.org/articles/15/6677/2022/)
- [检索来源 6](https://gmd.copernicus.org/preprints/gmd-2022-76/)
- [检索来源 7](https://acp.copernicus.org/articles/17/10071/2017/)
- [检索来源 8](https://acp.copernicus.org/articles/17/10071/2017/acp-17-10071-2017.pdf)
- [检索来源 9](https://acp.copernicus.org/preprints/acp-2016-1100/acp-2016-1100-AR1.pdf)
