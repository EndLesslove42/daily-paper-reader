---
title: "Spatial validation reveals poor predictive performance of large-scale ecological mapping models"
title_zh: "空间验证揭示大尺度生态制图模型的预测局限"
authors: "Pierre Ploton, Frédéric Mortier, Maxime Réjou-Méchain, Nicolas Barbier, Nicolas Picard, Vivien Rossi, Carsten Dormann, Guillaume Cornu, Gaëlle Viennois, Nicolas Bayol, Alexei Lyapustin, Sylvie Gourlet-Fleury, Raphaël Pélissier"
date: "2020-09-11"
tags: ["paper:精读区", "query:geospatial-surface", "query:deposition-constraints"]
score: 8.0
evidence: "固定测试站和完整观测窗，按站间距分位数扩大训练排除半径，同时剔除同站派生记录。对比原模式、观测校准模型与仅用坐标和月份的基线，画出各距离下校准相对原模式的误差改善。多远以后改善会消失？"
tldr: "Ploton 等利用中非约 1180 万棵树的调查记录构建森林地上生物量参考数据，检验随机森林从遥感和环境变量中学到了多少可带到远处的信息。"
source: "Nature Communications"
selection_source: "codex-subscription"
summary_format: "problem-oriented"
method: "优先看图 5。固定测试像元，逐渐排除其周边一定半径内的训练样本，每次重新拟合。作者还训练了只看经纬度的随机森林，检验环境变量能否提供超出空间位置的信息。"
result: "无缓冲区时平均 R² 约为 0.50，最近训练像元相距约 50 千米时降至约 0.15，超过 100 千米后接近零。仅用坐标的模型与环境变量模型表现相近。"
conclusion: "结论针对该区域、预测变量和森林调查布局。研究中的距离阈值不具备跨任务通用性。"
critical_assessment: "阅读者推断｜扩大排除半径会同时改变训练样本量和环境覆盖。若误差上升，可能还包含样本减少或气候条件外推的影响。加入等量随机删站对照，再在相似环境范围内比较两条误差曲线。"
differences: "森林制图主要处理空间依赖。大气输送存在方向性，近邻还可能共享天气过程。可另设上风向剔除和连续时段留出，分别检验空间与时间迁移。"
---

[原文](https://www.nature.com/articles/s41467-020-18321-y) · 非近期文献（按研究价值选入） · 已阅读全文

## 本文研究了什么？
Ploton 等利用中非约 1180 万棵树的调查记录构建森林地上生物量参考数据，检验随机森林从遥感和环境变量中学到了多少可带到远处的信息。

优先看图 5。固定测试像元，逐渐排除其周边一定半径内的训练样本，每次重新拟合。作者还训练了只看经纬度的随机森林，检验环境变量能否提供超出空间位置的信息。

无缓冲区时平均 R² 约为 0.50，最近训练像元相距约 50 千米时降至约 0.15，超过 100 千米后接近零。仅用坐标的模型与环境变量模型表现相近。

## 有哪些局限或隐含问题？
结论针对该区域、预测变量和森林调查布局。研究中的距离阈值不具备跨任务通用性。

**隐含问题分析（阅读者推断）**

阅读者推断｜扩大排除半径会同时改变训练样本量和环境覆盖。若误差上升，可能还包含样本减少或气候条件外推的影响。加入等量随机删站对照，再在相似环境范围内比较两条误差曲线。

## 对我的研究有什么用，哪里不同？
固定测试站和完整观测窗，按站间距分位数扩大训练排除半径，同时剔除同站派生记录。对比原模式、观测校准模型与仅用坐标和月份的基线，画出各距离下校准相对原模式的误差改善。多远以后改善会消失？

**差异与迁移前提**

森林制图主要处理空间依赖。大气输送存在方向性，近邻还可能共享天气过程。可另设上风向剔除和连续时段留出，分别检验空间与时间迁移。
