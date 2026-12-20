---
title: "A single-point modeling approach for the intercomparison and evaluation of ozone dry deposition across chemical transport models (Activity 2 of AQMEII4)"
title_zh: "八个站点的臭氧干沉降方案互比：相近的 Vd 可以来自不同路径"
authors: "Olivia E. Clifton, Donna Schwede, Christian Hogrefe, Jesse O. Bash, Sam Bland, Philip Cheung, Mhairi Coyle, Lisa Emberson, Johannes Flemming, Erick Fredj, Stefano Galmarini, Laurens Ganzeveld, Orestis Gazetas, Ignacio Goded, Christopher D. Holmes, László Horváth, Vincent Huijnen, Qian Li, Paul A. Makar, Ivan Mammarella, Giovanni Manca, J. William Munger, Juan L. Pérez-Camanyo, Jonathan Pleim, Limei Ran, Roberto San Jose, Sam J. Silva, Ralf Staebler, Shihan Sun, Amos P. K. Tai, Eran Tas, Timo Vesala, Tamás Weidinger, Zhiyong Wu, Leiming Zhang"
date: "2023-09-06"
tags: ["paper:精读区", "query:surface-exchange", "query:deposition-surrogates"]
score: 8.0
evidence: "先在原参数化可导出路径诊断的样本上，对比只监督 Vd 和增加有效电导辅助监督两组。按站点留出，分别报告总量误差、各分量误差和分量之和与 Vd 的差。增加辅助监督后，独立通量表现是否改善？"
tldr: "Clifton、Silva 等将多个化学输送模式的干沉降方案单独运行，在北半球八个站点使用各站统一的气象和环境输入，比较方案间差异及其与实测臭氧通量推得的沉降速度之间的偏差。"
source: "Atmospheric Chemistry and Physics"
selection_source: "codex-subscription"
summary_format: "problem-oriented"
method: "优先看图 5。作者把每条路径对总 Vd 的贡献定义为有效电导，单位为 m/s，各项相加得到 Vd。先找总高度接近的柱子，再比较气孔、角质层和土壤各占多少。单个阻力的倒数通常不能直接用来做这种比较。"
result: "总 Vd 相近时，各模型给出的路径占比仍可不同。反过来，占比接近也可能伴随不同的总量。在部分站点，模型尤其难就角质层和土壤如何分担非气孔吸收达成一致。"
conclusion: "图中各分量来自模式诊断，观测主要检验总 Vd。统一外部驱动有助于比较方案，无法直接裁定哪一套路径分配正确。"
critical_assessment: "阅读者推断｜若只按总量误差筛选，气孔高估与土壤低估可能相互抵消。可从多次训练中选取留站 Vd 误差相近的模型，比较各路径绝对贡献及其跨季节变化，再用未参与训练的气孔电导资料检验分歧最大的时段。"
differences: "模拟路径标签适合检查是否复现原方案。网络内部权重需要经过明确的物理换算才能与有效电导对照。单点试验也未检验浓度反馈。"
---

[原文](https://acp.copernicus.org/articles/23/9911/2023/) · 非近期文献（按研究价值选入） · 已阅读全文

## 本文研究了什么？
Clifton、Silva 等将多个化学输送模式的干沉降方案单独运行，在北半球八个站点使用各站统一的气象和环境输入，比较方案间差异及其与实测臭氧通量推得的沉降速度之间的偏差。

优先看图 5。作者把每条路径对总 Vd 的贡献定义为有效电导，单位为 m/s，各项相加得到 Vd。先找总高度接近的柱子，再比较气孔、角质层和土壤各占多少。单个阻力的倒数通常不能直接用来做这种比较。

总 Vd 相近时，各模型给出的路径占比仍可不同。反过来，占比接近也可能伴随不同的总量。在部分站点，模型尤其难就角质层和土壤如何分担非气孔吸收达成一致。

## 有哪些局限或隐含问题？
图中各分量来自模式诊断，观测主要检验总 Vd。统一外部驱动有助于比较方案，无法直接裁定哪一套路径分配正确。

**隐含问题分析（阅读者推断）**

阅读者推断｜若只按总量误差筛选，气孔高估与土壤低估可能相互抵消。可从多次训练中选取留站 Vd 误差相近的模型，比较各路径绝对贡献及其跨季节变化，再用未参与训练的气孔电导资料检验分歧最大的时段。

## 对我的研究有什么用，哪里不同？
先在原参数化可导出路径诊断的样本上，对比只监督 Vd 和增加有效电导辅助监督两组。按站点留出，分别报告总量误差、各分量误差和分量之和与 Vd 的差。增加辅助监督后，独立通量表现是否改善？

**差异与迁移前提**

模拟路径标签适合检查是否复现原方案。网络内部权重需要经过明确的物理换算才能与有效电导对照。单点试验也未检验浓度反馈。
