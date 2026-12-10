---
title: "Evaluation of and updates to the oxidized reactive nitrogen gaseous dry-deposition parameterization from the GEOS-Chem model, including a pathway for ground surface NO2 hydrolysis"
title_zh: "用通量观测分项检验气相活性氮干沉降与地表二氧化氮水解"
authors: "Brian L. Boys, Randall V. Martin, Trevor C. VandenBoer"
date: "2025-12-04"
tags: ["paper:精读区", "query:surface-exchange", "query:deposition-constraints", "query:source-sink-coupling"]
score: 8.0
evidence: "用相同的气象、浓度和采样窗口做基线、只更新扩散率、只更新表面路径和两者同时更新四组。看独立 NO₂ 和 NOᵧ 通量的窗口偏差、组分贡献及夜间响应；回嵌时另看 HONO、NO₂ 浓度和氮收支。可追问同时测得的组分浓度有限时，哪些观测最能区分水解增汇和扩散率修正。"
tldr: "Boys 等把 GEOS-Chem 干沉降代码拆出做单点对照，依次调整观测高度、扩散率和地表阻力，评估 HNO₃、NO₂ 及氧化态活性氮总量 NOᵧ 的沉降。作者用 Harvard Forest 的涡度相关通量检验夜间非气孔吸收，并考虑土壤 NO 排放和冠层内化学。"
source: "Atmospheric Chemistry and Physics"
selection_source: "codex-subscription"
summary_format: "problem-oriented"
method: "优先看图 6 和表 2。图 6 对照三个方案的 NOᵧ 日变化和模型分物种贡献。作者按各物种浓度分数加权汇总模拟 Vd，将其与经过土壤 NO 等项校正的观测推断值比较。"
result: "修改分子扩散率使估算的夜间总 NOᵧ Vd 降低约 28%，引入 NO₂ 地表非均相水解使其增加约 25%。完整更新仍有约 19% 的夜间低偏差。总 Vd 的小变化掩盖了两个改动造成的较大相反响应。"
conclusion: "这是单点模块诊断。总 NOᵧ 与分物种浓度等量只有 19 个完全同步的小时样本，缺失组分用日变化气候态比例填补。图 6 的分物种贡献含参数化 Vd，直接观测证据来自涡度相关通量，HONO 再释放也存在不确定性。"
pdf: "https://acp.copernicus.org/articles/25/17553/2025/acp-25-17553-2025.pdf"
critical_assessment: "阅读者推断。NOᵧ 的组分比例既进入模型汇总权重，又有部分由日变化气候态填补，因此总误差可能对填补假设敏感。可在完整配对小时和填补样本上分开比较误差；再扰动浓度比例与土壤 NO 校正，检查水解和扩散率调整的相对效应是否稳定。"
differences: "论文的高频通量可支持日夜过程对照。只有月累计质量时，先在匹配物种与空间支持下逐步积分通量，再用独立的组分或短窗口通量验证过程分解。"
---

[原文](https://acp.copernicus.org/articles/25/17553/2025/) · 非近期文献（按研究价值选入） · 已阅读全文

## 本文研究了什么？
Boys 等把 GEOS-Chem 干沉降代码拆出做单点对照，依次调整观测高度、扩散率和地表阻力，评估 HNO₃、NO₂ 及氧化态活性氮总量 NOᵧ 的沉降。作者用 Harvard Forest 的涡度相关通量检验夜间非气孔吸收，并考虑土壤 NO 排放和冠层内化学。

优先看图 6 和表 2。图 6 对照三个方案的 NOᵧ 日变化和模型分物种贡献。作者按各物种浓度分数加权汇总模拟 Vd，将其与经过土壤 NO 等项校正的观测推断值比较。

修改分子扩散率使估算的夜间总 NOᵧ Vd 降低约 28%，引入 NO₂ 地表非均相水解使其增加约 25%。完整更新仍有约 19% 的夜间低偏差。总 Vd 的小变化掩盖了两个改动造成的较大相反响应。

## 有哪些局限或隐含问题？
这是单点模块诊断。总 NOᵧ 与分物种浓度等量只有 19 个完全同步的小时样本，缺失组分用日变化气候态比例填补。图 6 的分物种贡献含参数化 Vd，直接观测证据来自涡度相关通量，HONO 再释放也存在不确定性。

**隐含问题分析（阅读者推断）**

阅读者推断。NOᵧ 的组分比例既进入模型汇总权重，又有部分由日变化气候态填补，因此总误差可能对填补假设敏感。可在完整配对小时和填补样本上分开比较误差；再扰动浓度比例与土壤 NO 校正，检查水解和扩散率调整的相对效应是否稳定。

## 对我的研究有什么用，哪里不同？
用相同的气象、浓度和采样窗口做基线、只更新扩散率、只更新表面路径和两者同时更新四组。看独立 NO₂ 和 NOᵧ 通量的窗口偏差、组分贡献及夜间响应；回嵌时另看 HONO、NO₂ 浓度和氮收支。可追问同时测得的组分浓度有限时，哪些观测最能区分水解增汇和扩散率修正。

**差异与迁移前提**

论文的高频通量可支持日夜过程对照。只有月累计质量时，先在匹配物种与空间支持下逐步积分通量，再用独立的组分或短窗口通量验证过程分解。
