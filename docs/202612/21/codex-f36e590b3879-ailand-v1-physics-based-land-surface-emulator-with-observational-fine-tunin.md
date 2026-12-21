---
title: "aiLand v1: physics-based land surface emulator with observational fine-tuning"
title_zh: "aiLand 如何用通量塔观测微调陆面模拟器，并检验未见站点和年份？"
authors: "Nina Raoult, Ewan Pinnington, Mario Santa Cruz, Florian Pinault, Baudouin Raoult, Natalie Zelenka, Gabriele Arduini, Gianpaolo Balsamo, Souhail Boussetta, Matthew Chantry, Patricia de Rosnay, Peter Dueben, Christoph Rüdiger"
date: "2026-11-12"
tags: ["paper:精读区", "query:deposition-surrogates", "query:surface-exchange", "query:deposition-constraints"]
score: 8.0
evidence: "从同一预训练模型出发，比较只调输出层、先调输出层再低学习率解冻、直接全网微调。固定站点和连续时段留出，横轴画独立窗口通量误差变化，纵轴画未参与校准物种的模拟参考误差变化。多少站能兼顾观测改善和原有技能？"
tldr: "作者先用 ecLand 模拟训练陆面状态演变和通量预测，再利用 FLUXNET 观测修正潜热与感热通量。五种策略改变了输出层容量、主干是否更新和学习率，便于检查观测修正能否迁移到其他站点。"
source: "Geoscientific Model Development"
selection_source: "codex-subscription"
summary_format: "problem-oriented"
method: "优先看图 8。S4 先只更新诊断输出层，再以 10⁻⁶ 的学习率解冻全网。每个点代表一个站，横纵轴分别是潜热和感热日均值的 RMSE 相对预训练模型的变化。左下象限表示两者同时改善。"
result: "2020–2023 年有有效数据的 17 个留出站中，S4 分别在 14 个站改善潜热、14 个站改善感热，两项同时改善的有 11 个。加深输出层的 S2 训练误差最低，却有最大的潜热训练站与验证站误差差距。"
conclusion: "微调阶段划出 42 个验证站，后续年份的表 7 和图 8 只有 17 个验证站可评估。结论适用于这一子集及日均通量。"
critical_assessment: "阅读者推断｜若持续提供观测的站点集中于某类地表，跨年表现会受站点构成影响。可固定这 17 站重算早期指标，再按植被与气候比较其余站点，分离时间变化和样本变化。"
differences: "原文有直接的水热通量监督。沉降速度需要先通过宿主和真实采样窗转换为可比观测。未观测物种的模拟误差只能衡量遗忘，不能证明实测精度。"
---

[原文](https://gmd.copernicus.org/articles/19/10763/2026/) · 非近期文献（按研究价值选入） · 已阅读全文

## 本文研究了什么？
作者先用 ecLand 模拟训练陆面状态演变和通量预测，再利用 FLUXNET 观测修正潜热与感热通量。五种策略改变了输出层容量、主干是否更新和学习率，便于检查观测修正能否迁移到其他站点。

优先看图 8。S4 先只更新诊断输出层，再以 10⁻⁶ 的学习率解冻全网。每个点代表一个站，横纵轴分别是潜热和感热日均值的 RMSE 相对预训练模型的变化。左下象限表示两者同时改善。

2020–2023 年有有效数据的 17 个留出站中，S4 分别在 14 个站改善潜热、14 个站改善感热，两项同时改善的有 11 个。加深输出层的 S2 训练误差最低，却有最大的潜热训练站与验证站误差差距。

## 有哪些局限或隐含问题？
微调阶段划出 42 个验证站，后续年份的表 7 和图 8 只有 17 个验证站可评估。结论适用于这一子集及日均通量。

**隐含问题分析（阅读者推断）**

阅读者推断｜若持续提供观测的站点集中于某类地表，跨年表现会受站点构成影响。可固定这 17 站重算早期指标，再按植被与气候比较其余站点，分离时间变化和样本变化。

## 对我的研究有什么用，哪里不同？
从同一预训练模型出发，比较只调输出层、先调输出层再低学习率解冻、直接全网微调。固定站点和连续时段留出，横轴画独立窗口通量误差变化，纵轴画未参与校准物种的模拟参考误差变化。多少站能兼顾观测改善和原有技能？

**差异与迁移前提**

原文有直接的水热通量监督。沉降速度需要先通过宿主和真实采样窗转换为可比观测。未观测物种的模拟误差只能衡量遗忘，不能证明实测精度。
