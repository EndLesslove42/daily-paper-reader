# 日报 · 2026-12-13

- 生成时间：2026-12-13T09:06:43+08:00
- 当次推荐总数：3
- 精读区：3
- 速读区：0

## 今日简报
本期用三个对照检验过程模块。森林碳循环研究比较哪些额外观测能收窄哪些参数。臭氧研究检验总通量能把沉降路径区分到什么程度。ICON研究把模块接口的运行成本与回嵌后的物理反馈放在同一个试验中比较。

## 精读区
1. [用存量与通量观测共同约束森林碳循环参数](/202612/13/codex-7930ac5e5bcd-estimating-parameters-of-a-forest-ecosystem-c-model-with-measurements-of-st) — 把低维沉降参数的试验设为仅浓度、仅独立累计干通量、二者联合三组，并按来源和季节留出。对照各参数区间的宽度和留出观测的预测误差，检查新增资料到底约束了哪一组参数。进一步可问，哪类观测对原来最不确定的参数最有信息量？
2. [美国东北部森林夏季白天臭氧沉降速度受哪些过程控制](/202612/13/codex-2d6c20093f4f-spatiotemporal-controls-on-observed-daytime-ozone-deposition-velocity-over) — 先选有高频臭氧通量与配套气象的站点，对照只允许一条阻力路径变化和允许多条路径变化的结果。按年份和降雨状态留出，比较总通量偏差，并记录与土壤箱通量或气孔导度等诊断的一致性。进一步可问，哪些额外量能把土壤与叶表沉降约束分开？
3. [将暖雨微物理代理SuperdropNet嵌回ICON后的开销与稳定性](/202612/13/codex-99fcbce54a12-efficient-and-stable-coupling-of-the-superdropnet-deep-learning-based-cloud) — 为同一代理比较格点逐次调用与按MPI本地块批量调用，与原模块使用相同网格、步长和核数。记录装包、推理、回填及整次运行耗时，同时按低、高沉降贡献区间对比浓度和累计沉降变化。进一步可问，切换批量大小后，瓶颈从调用成本转向推理是在什么规模发生的？

## 速读区
- 本次无合适推荐。

## 检索记录
以稀疏通量与长期存量联合反演、臭氧干沉降的路径归因、局部物理代理的宿主回嵌为检索入口。检索不限年份，入选2010至2024年正式发表的三篇论文，核读方法、结果及相关图表，并按题名、DOI和已核实的预印本身份检查既往推荐。三篇分别提供单站留时段、森林间对照和理想化在线试验，证据适用范围各异。

- [检索来源 1](https://link.springer.com/article/10.1007/s00442-010-1628-y)
- [检索来源 2](https://www.nrs.fs.usda.gov/pubs/jrnl/2010/nrs_2010_richardson_001.pdf)
- [检索来源 3](https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2018JD029073)
- [检索来源 4](https://gmd.copernicus.org/articles/17/4017/2024/)
- [检索来源 5](https://egusphere.copernicus.org/preprints/2023/egusphere-2023-2047/)
