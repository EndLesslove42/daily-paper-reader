---
title: "Simulating Atmospheric Processes in Earth System Models and Quantifying Uncertainties With Deep Learning Multi-Member and Stochastic Parameterizations"
title_zh: "回嵌后能跑得更久，可能恰恰因为网络抹平了变化吗？"
authors: "Gunnar Behrens, Tom Beucler, Fernando Iglesias-Suarez, Sungduk Yu, Pierre Gentine, Michael Pritchard, Mierk Schwabe, Veronika Eyring"
date: "2025-04-13"
tags: ["paper:精读区", "query:deposition-surrogates", "query:source-sink-coupling"]
score: 8.0
evidence: "把原物理、原代理和保持日均值的平滑代理放在同一段离线驱动上回放，再用相同初值短期回嵌。比较通量高分位、浓度日振幅、质量收支和整模式耗时。若平滑组漂移更小，是否同时漏掉了强交换事件？"
tldr: "作者比较多种随机神经参数化，再将候选方案接入 CESM2。完整回嵌很快失稳后，作者让原超参数化方案继续计算云冰和云液水倾向，其余预测量由代理提供。"
source: "Journal of Advances in Modeling Earth Systems"
selection_source: "codex-subscription"
summary_format: "problem-oriented"
method: "优先看第 5 节中保留原凝结物计算的单网络对照。七个网络中六个在前五天内崩溃，另一个将许多情形预测成近乎持续的毛毛雨，离线误差最大却维持得更久。再看移除该成员后集合失稳的试验。"
result: "多成员方案配合部分耦合可运行超过五个月，但热力场和降水分布仍有偏差。保留并行运行的原物理方案也降低了计算效率。"
conclusion: "作者指出成员数量影响稳定性和成本。该试验既没有给出任意时长的稳定保证，也没有证明简单平滑就能改善过程模拟。"
pdf: "https://elib.dlr.de/213814/1/J%20Adv%20Model%20Earth%20Syst%20-%202025%20-%20Behrens%20-%20Simulating%20Atmospheric%20Processes%20in%20Earth%20System%20Models%20and%20Quantifying-1.pdf"
critical_assessment: "阅读者推断：去掉异常成员同时改变了集合规模和输出分布，难以单独判断平滑作用。可保持成员数固定，分别换入正常成员和可控平滑版本，跟踪极值衰减与失稳时间。"
differences: "云凝结物有直接状态反馈，单向沉降速度通过宿主移除项影响浓度。应在相同强迫下比较响应，再用独立通量检验，不能仅凭更接近模拟教师判断物理更真。"
---

[原文](https://doi.org/10.1029/2024MS004272) · 非近期文献（按研究价值选入） · 已阅读全文

## 本文研究了什么？
作者比较多种随机神经参数化，再将候选方案接入 CESM2。完整回嵌很快失稳后，作者让原超参数化方案继续计算云冰和云液水倾向，其余预测量由代理提供。

优先看第 5 节中保留原凝结物计算的单网络对照。七个网络中六个在前五天内崩溃，另一个将许多情形预测成近乎持续的毛毛雨，离线误差最大却维持得更久。再看移除该成员后集合失稳的试验。

多成员方案配合部分耦合可运行超过五个月，但热力场和降水分布仍有偏差。保留并行运行的原物理方案也降低了计算效率。

## 有哪些局限或隐含问题？
作者指出成员数量影响稳定性和成本。该试验既没有给出任意时长的稳定保证，也没有证明简单平滑就能改善过程模拟。

**隐含问题分析（阅读者推断）**

阅读者推断：去掉异常成员同时改变了集合规模和输出分布，难以单独判断平滑作用。可保持成员数固定，分别换入正常成员和可控平滑版本，跟踪极值衰减与失稳时间。

## 对我的研究有什么用，哪里不同？
把原物理、原代理和保持日均值的平滑代理放在同一段离线驱动上回放，再用相同初值短期回嵌。比较通量高分位、浓度日振幅、质量收支和整模式耗时。若平滑组漂移更小，是否同时漏掉了强交换事件？

**差异与迁移前提**

云凝结物有直接状态反馈，单向沉降速度通过宿主移除项影响浓度。应在相同强迫下比较响应，再用独立通量检验，不能仅凭更接近模拟教师判断物理更真。
