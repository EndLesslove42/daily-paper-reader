# 日报 · 2026-12-04

- 生成时间：2026-12-04T09:55:21+08:00
- 当次推荐总数：3
- 精读区：0
- 速读区：3

## 今日简报
三篇选读从观测驱动、过程结构和参数估计三个角度检验误差代偿。可借用的三种对照是交叉扰动土壤水分和干沉降方案，把气象强迫不确定性传入反演，以及比较固定背景、单向传递不确定性和双向联合校准。

## 精读区
- 本次无合适推荐。

## 速读区
1. [卫星土壤湿度同化对天气与臭氧模拟的影响：干沉降参数化敏感性](/202612/04/codex-d7e4326c54b2-satellite-soil-moisture-data-assimilation-impacts-on-modeling-weather-varia) — 按土壤质地和含水量区间留站，对两种气象驱动分别运行同一原模块与替代模块。先比较离线 Vd 的局地灵敏度，再比较耦合后的累计干沉降和臭氧浓度。优先检查在一个站校准后，另一个土壤湿度区间中的响应方向和幅度。
2. [把降雨强迫不确定性带入水文参数的贝叶斯反演](/202612/04/codex-78e58ca9d094-bayesian-parameter-inference-in-hydrological-modelling-using-a-hamiltonian) — 在一个观测窗口先做低维前向反演。对照只用固定气象与对合理降雨强迫集合逐一积分再汇总参数不确定性，使用相同月累计目标。检验参数偏移、合成真值区间覆盖率，以及在独立时段的沉降误差。
3. [模块化贝叶斯推断中限制统计反馈的一般框架](/202612/04/codex-bdfdddc61875-a-general-framework-for-cutting-feedback-within-modularized-bayesian-infere) — 用一个排放乘子和一个沉降路径乘子做低维合成试验。比较固定排放、仅用独立排放证据形成分布后逐样本校准沉降、以及联合更新两者三组。分别人为给浓度算子和排放先验加偏差，比较已知沉降系数的恢复率和留站累计通量。

## 检索记录
检索了陆面强迫与臭氧干沉降的交互、输入不确定性下的水文反演，以及结构误差下的模块化贝叶斯推断。检索未设发表年份窗口，核对了期刊版和讨论稿身份。三篇均按关键图和方法选读。

- [检索来源 1](https://acp.copernicus.org/articles/22/7461/2022/acp-22-7461-2022.html)
- [检索来源 2](https://hess.copernicus.org/articles/27/2935/2023/)
- [检索来源 3](https://academic.oup.com/jrsssb/article/87/4/1171/8096422)
- [检索来源 4](https://api.repository.cam.ac.uk/server/api/core/bitstreams/3590e163-3a71-481e-9371-4be4764cbafa/content)
