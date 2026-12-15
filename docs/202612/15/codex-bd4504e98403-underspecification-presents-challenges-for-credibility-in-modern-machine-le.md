---
title: "Underspecification Presents Challenges for Credibility in Modern Machine Learning"
title_zh: "验证分数相近的模型，为什么换个环境就会分道扬镳？"
authors: "Alexander D'Amour, Katherine Heller, Dan Moldovan, Ben Adlam, Babak Alipanahi, Alex Beutel, Christina Chen, Jonathan Deaton, Jacob Eisenstein, Matthew D. Hoffman, Farhad Hormozdiari, Neil Houlsby, Shaobo Hou, Ghassen Jerfel, Alan Karthikesalingam, Mario Lucic, Yian Ma, Cory McLean, Diana Mincu, Akinori Mitani, Andrea Montanari, Zachary Nado, Vivek Natarajan, Christopher Nielson, Thomas F. Osborne, Rajiv Raman, Kim Ramasamy, Rory Sayres, Jessica Schrouff, Martin Seneviratne, Shannon Sequeira, Harini Suresh, Victor Veitch, Max Vladymyrov, Xuezhi Wang, Kellie Webster, Steve Yadlowsky, Taedong Yun, Xiaohua Zhai, D. Sculley"
date: "2020-11-06"
tags: ["paper:精读区", "query:deposition-constraints", "query:deposition-surrogates"]
score: 8.0
evidence: "在模拟真值试验中只提供站点月累计量，保留月误差相近的多组解，再加入少量独立短窗通量重训。比较两组的留区通量误差、逐时 Vd 离散度和真值偏差。关键问题是短窗数据能否同时减少分歧和偏差？"
tldr: "训练与常规验证可能容许多个表现相同、行为却不同的模型。论文用机理模型、医学与机器学习案例研究哪些差异只有在部署条件变化后才显露。"
source: "arXiv 首发，后发表于 JMLR 23(226), 2022"
selection_source: "codex-subscription"
summary_format: "problem-oriented"
method: "优先看 JMLR 版图 1。用合成传染病轨迹的早期感染人数拟合传播率 β 与感染期 D。早期增长主要约束 β−1/D，改变初始参数后再比较完整轨迹，能直观看到哪些信息没有被观测确定。"
result: "不同参数组合可以解释同一段早期增长，却给出不同的后期轨迹。作者进一步比较常规验证成绩和压力测试成绩，检查前者能否预示模型在新条件下的表现。"
conclusion: "作者的例子依赖针对部署风险设计的压力测试。合成例子有已知动力学，现实应用中能测试哪些变化取决于可用数据。"
pdf: "https://jmlr.org/papers/volume23/20-1335/20-1335.pdf"
critical_assessment: "阅读者推断：多次训练若都从同一预训练解附近出发，预测一致可能只反映初值范围窄。可对比同一初值微扰和多个独立初值，并检查扩大初值范围是否增加留区预测分歧。"
differences: "示例中的参数组合可解析推导。耦合模式中需额外扰动排放和混合，检查相同结论能否维持。真实月量拟合成功无法验证逐时 Vd，多初值分歧也没有概率区间的保证。"
---

[原文](https://arxiv.org/abs/2011.03395) · 非近期文献（按研究价值选入） · 已阅读全文

## 本文研究了什么？
训练与常规验证可能容许多个表现相同、行为却不同的模型。论文用机理模型、医学与机器学习案例研究哪些差异只有在部署条件变化后才显露。

优先看 JMLR 版图 1。用合成传染病轨迹的早期感染人数拟合传播率 β 与感染期 D。早期增长主要约束 β−1/D，改变初始参数后再比较完整轨迹，能直观看到哪些信息没有被观测确定。

不同参数组合可以解释同一段早期增长，却给出不同的后期轨迹。作者进一步比较常规验证成绩和压力测试成绩，检查前者能否预示模型在新条件下的表现。

## 有哪些局限或隐含问题？
作者的例子依赖针对部署风险设计的压力测试。合成例子有已知动力学，现实应用中能测试哪些变化取决于可用数据。

**隐含问题分析（阅读者推断）**

阅读者推断：多次训练若都从同一预训练解附近出发，预测一致可能只反映初值范围窄。可对比同一初值微扰和多个独立初值，并检查扩大初值范围是否增加留区预测分歧。

## 对我的研究有什么用，哪里不同？
在模拟真值试验中只提供站点月累计量，保留月误差相近的多组解，再加入少量独立短窗通量重训。比较两组的留区通量误差、逐时 Vd 离散度和真值偏差。关键问题是短窗数据能否同时减少分歧和偏差？

**差异与迁移前提**

示例中的参数组合可解析推导。耦合模式中需额外扰动排放和混合，检查相同结论能否维持。真实月量拟合成功无法验证逐时 Vd，多初值分歧也没有概率区间的保证。
