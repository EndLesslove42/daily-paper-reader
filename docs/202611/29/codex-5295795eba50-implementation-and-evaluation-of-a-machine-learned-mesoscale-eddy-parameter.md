---
title: "Implementation and Evaluation of a Machine Learned Mesoscale Eddy Parameterization Into a Numerical Ocean Circulation Model"
title_zh: "将机器学习中尺度涡参数化移植到海洋环流模式并评估"
authors: "Cheng Zhang, Pavel Perezhogin, Cem Gultekin, Alistair Adcroft, Carlos Fernandez-Granda, Laure Zanna"
date: "2023-10-10"
tags: ["paper:速读区", "query:deposition-surrogates", "query:source-sink-coupling"]
score: 9.6
evidence: "把原物理沉降、当前网络 CPU 推理、轻量替代和可用的 GPU 批推理放在同一算例上做计时，再以固定误差容限比较整步耗时。值得追问的是，针对部署减少卷积邻域或模型宽度后，在线预算是否比离线误差更早退化。"
tldr: "把已训练的随机卷积闭合移植到 Fortran 海洋模式 MOM6，以理想化风驱双环流检验不同分辨率下的在线表现及硬件开销。"
source: "Journal of Advances in Modeling Earth Systems"
selection_source: "codex-subscription"
summary_format: "problem-oriented"
method: "优先看图21。它按网格分辨率和 MPI 并行配置拆开动力核心与代理推理的处理时间，并对照 CPU 与共享 GPU 推理。原文另说明通过 Forpy 传递阵列，以及卷积邻域带来的边界通信。"
result: "在所测双环流配置中，代理可稳定积分，但部分深度需重新调整强迫幅度，边界附近出现偏差。该案例的 CPU 推理用时约为动力核心的十倍量级。共享 GPU 降低了推理时间，仍有 MPI 任务分组和数据传输的工程约束。"
conclusion: "作者指出近壁流动适用性较弱，且所测并行范围最多使用 32 个 CPU 进程与两块 GPU。核对期刊摘要、接口与计时、边界分析和结论的相关段落，未读完全篇。"
critical_assessment: "阅读者推断：图21的相对耗时由所用卷积、并行布局和理想化宿主共同决定。把同一倍率用于其他系统会混淆推理与数据搬运开销。可在相同 MPI 分域和批量下分别计时打包、传输、推理、回写和整步，量化性能拐点。"
differences: "该模型预测水平动量强迫，有空间卷积和海岸邻域交换。若沉降网络逐列计算，通信瓶颈可能集中在打包和设备同步。应套用计时分解和跨边界诊断，而不直接迁移其速度倍率。"
---

[原文](https://agupubs.onlinelibrary.wiley.com/doi/10.1029/2023MS003697) · 非近期文献（按研究价值选入） · 仅核对摘要

## 本文研究了什么？
把已训练的随机卷积闭合移植到 Fortran 海洋模式 MOM6，以理想化风驱双环流检验不同分辨率下的在线表现及硬件开销。

优先看图21。它按网格分辨率和 MPI 并行配置拆开动力核心与代理推理的处理时间，并对照 CPU 与共享 GPU 推理。原文另说明通过 Forpy 传递阵列，以及卷积邻域带来的边界通信。

在所测双环流配置中，代理可稳定积分，但部分深度需重新调整强迫幅度，边界附近出现偏差。该案例的 CPU 推理用时约为动力核心的十倍量级。共享 GPU 降低了推理时间，仍有 MPI 任务分组和数据传输的工程约束。

## 有哪些局限或隐含问题？
作者指出近壁流动适用性较弱，且所测并行范围最多使用 32 个 CPU 进程与两块 GPU。核对期刊摘要、接口与计时、边界分析和结论的相关段落，未读完全篇。

**隐含问题分析（阅读者推断）**

阅读者推断：图21的相对耗时由所用卷积、并行布局和理想化宿主共同决定。把同一倍率用于其他系统会混淆推理与数据搬运开销。可在相同 MPI 分域和批量下分别计时打包、传输、推理、回写和整步，量化性能拐点。

## 对我的研究有什么用，哪里不同？
把原物理沉降、当前网络 CPU 推理、轻量替代和可用的 GPU 批推理放在同一算例上做计时，再以固定误差容限比较整步耗时。值得追问的是，针对部署减少卷积邻域或模型宽度后，在线预算是否比离线误差更早退化。

**差异与迁移前提**

该模型预测水平动量强迫，有空间卷积和海岸邻域交换。若沉降网络逐列计算，通信瓶颈可能集中在打包和设备同步。应套用计时分解和跨边界诊断，而不直接迁移其速度倍率。
