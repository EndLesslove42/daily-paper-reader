# 日报 · 2026-12-07

- 生成时间：2026-12-07T11:06:51+08:00
- 当次推荐总数：3
- 精读区：3
- 速读区：0

## 今日简报
今天选读三篇互补的研究。Silva 等将臭氧沉降模型带到另一座森林，并更换气象驱动。Gjini 等比较如何用时间统计量无梯度地校准小型网络。Yuval 与 O’Gorman 用宿主模式积分检验不同网格的离线评分。三篇分别对应跨站观测校准、低维参数反演和回嵌验证。

## 精读区
1. [用跨森林观测检验臭氧干沉降速度的深度学习参数化](/202612/07/codex-dca8213271e4-a-deep-learning-parameterization-for-ozone-dry-deposition-velocities) — 挑一个有独立臭氧通量且浓度配对的站点做整站留出。以原沉降方案和仅用模拟标签的网络为基线，加入观测约束后，分别用塔基气象和匹配的 WRF 气象评估同一窗口。比较累计通量偏差、配对时段的 Vd 误差和小时相关。若性能随驱动切换明显变化，可追问不同输入的站点到网格偏差是否做过逐项替换诊断。
2. [比较集合卡尔曼反演的计算成本与收敛可靠性](/202612/07/codex-6ac814f76f63-the-ensemble-kalman-inversion-race) — 先把待校准量限制为少数机理修正系数。用真实观测的站点和采样窗口生成合成数据，在同一前向预算下比较只保留预训练模型、局部参数扫描和正则化集合反演。记录恢复的系数、留出窗口通量误差、前向次数和失败率，再加入背景过程扰动复测。可追问模拟教师在不同物理状态下系统偏离时，团队如何放宽先验并保留稳定性。
3. [跨网格检验亚网格参数化的离线表现与回嵌稳定性](/202612/07/codex-fc7ccb9bc9df-stable-machine-learning-parameterization-of-subgrid-processes-for-climate-m) — 把候选沉降网络和原方案在同一 CMAQ 网格、时间步与 CPU 配置回嵌，对照离线 Vd 排名、累计干沉降、近地浓度漂移、物种收支及整模耗时。再在第二网格用匹配的观测支持重复，分别报告每网格重训及直接迁移。若离线和在线排序背离，可追问作者用于区分粗粒化误差和反馈误差的共同尺度诊断怎样推广至地表通量。

## 速读区
- 本次无合适推荐。

## 检索记录
从目标课题组的公开发表目录和作者名单检索，覆盖臭氧沉降、集合反演、亚网格参数化和粒子分辨气溶胶，未设发表年份窗口。逐篇核对已推台账及预印本和正式版。入选论文均查阅正文的方法、结果和图表。针对气象驱动替换、真实观测窗口和跨网格回嵌分别记录可复现实验。

- [检索来源 1](https://www.samjsilva.com/publications)
- [检索来源 2](https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2018GL081049)
- [检索来源 3](https://climate-dynamics.org/group-publications/)
- [检索来源 4](https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2025MS005629)
- [检索来源 5](https://arxiv.org/abs/2511.15853)
- [检索来源 6](https://pog.mit.edu/publications.html)
- [检索来源 7](https://pog.mit.edu/src/yuval_machine_learning_climate_2020.pdf)
- [检索来源 8](https://arxiv.org/abs/2001.03151)
- [检索来源 9](https://nriemer.web.illinois.edu/pubs.html)
- [检索来源 10](https://arxiv.org/abs/2611.36744)
