---
title: "Revisiting Machine Learning Approaches for Short- and Longwave Radiation Inference in Weather and Climate Models"
title_zh: "短波与长波辐射代理在 ICON 中的回嵌、稳定性与计时"
authors: "Guillaume Bertoli, Salman Mohebi, Firat Ozdemir, Jonas Jucker, Stefan Rüdisühli, Fernando Perez-Cruz, Mathieu Salzmann, Sebastian Schemm"
date: "2025-09-23"
tags: ["paper:速读区", "query:deposition-surrogates", "query:source-sink-coupling"]
score: 8.0
evidence: "在同一 CPU 配置上对照原物理模块、现有代理及蒸馏的小型 MLP。使用相同格点、线程和 MPI 布局，分别计特征组装、推理、写回和整机墙钟，并在相同观测窗口比较浓度和累计沉降。用整机计时及留站误差共同筛选网络尺寸。"
tldr: "作者将辐射传输代理嵌回 GPU 版 ICON，比较不同网络结构、大小及后处理的回嵌效果。宿主和代理可在同一设备上交接输入输出，避免了接口绕经主机内存带来的搬运。"
source: "Journal of Advances in Modeling Earth Systems"
selection_source: "codex-subscription"
summary_format: "problem-oriented"
method: "优先看表 3 对照图 9。表 3 统计 ICON 连续 100 步中的辐射计算时间，图 9 对照不同结构及不同尺寸的双向 LSTM 接入后随时间演化的全球平均温度。"
result: "12 块 A100 的测试中，原 ecRad 辐射模块用 26 秒，大型双向 LSTM 用 28 秒，MLP 用 3 秒。较小的双向 LSTM 虽然更快，高层温度仍可能出现漂移。精度最好的配置需要处理模式顶附近的加热率误差。"
conclusion: "选读方法、回嵌结果、表 3 和总结。表中是辐射计算计时。代理使用单精度，基线 ecRad 使用双精度。作者指出经优化的单精度基线和实际生产调用频率都可能改变收益。"
critical_assessment: "阅读者推断。表 3 每步以完整分辨率调用辐射，因此延迟和吞吐的相对份额与实际使用中降低调用频率的配置可能不同。同一硬件应在生产步频、批量与 MPI 布局下复测，并在接近的数值精度和物理误差容限下比较。"
differences: "ICON 试验是 GPU 常驻宿主。主要在 CPU 上运行的化学输送模式需要另测搬运、同步和不同批量，辐射模块倍率只可参考测试设计。"
---

[原文](https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2025MS004956) · 非近期文献（按研究价值选入） · 仅核对摘要

## 本文研究了什么？
作者将辐射传输代理嵌回 GPU 版 ICON，比较不同网络结构、大小及后处理的回嵌效果。宿主和代理可在同一设备上交接输入输出，避免了接口绕经主机内存带来的搬运。

优先看表 3 对照图 9。表 3 统计 ICON 连续 100 步中的辐射计算时间，图 9 对照不同结构及不同尺寸的双向 LSTM 接入后随时间演化的全球平均温度。

12 块 A100 的测试中，原 ecRad 辐射模块用 26 秒，大型双向 LSTM 用 28 秒，MLP 用 3 秒。较小的双向 LSTM 虽然更快，高层温度仍可能出现漂移。精度最好的配置需要处理模式顶附近的加热率误差。

## 有哪些局限或隐含问题？
选读方法、回嵌结果、表 3 和总结。表中是辐射计算计时。代理使用单精度，基线 ecRad 使用双精度。作者指出经优化的单精度基线和实际生产调用频率都可能改变收益。

**隐含问题分析（阅读者推断）**

阅读者推断。表 3 每步以完整分辨率调用辐射，因此延迟和吞吐的相对份额与实际使用中降低调用频率的配置可能不同。同一硬件应在生产步频、批量与 MPI 布局下复测，并在接近的数值精度和物理误差容限下比较。

## 对我的研究有什么用，哪里不同？
在同一 CPU 配置上对照原物理模块、现有代理及蒸馏的小型 MLP。使用相同格点、线程和 MPI 布局，分别计特征组装、推理、写回和整机墙钟，并在相同观测窗口比较浓度和累计沉降。用整机计时及留站误差共同筛选网络尺寸。

**差异与迁移前提**

ICON 试验是 GPU 常驻宿主。主要在 CPU 上运行的化学输送模式需要另测搬运、同步和不同批量，辐射模块倍率只可参考测试设计。
