---
title: "Error characterisation of global active and passive microwave soil moisture datasets"
title_zh: "没有公认真值时，三份资料能否互相估计误差？"
authors: "W. A. Dorigo, K. Scipal, R. M. Parinussa, Y. Y. Liu, W. Wagner, R. A. M. de Jeu, V. Naeimi"
date: "2010-12-16"
tags: ["paper:精读区", "query:deposition-constraints", "query:geospatial-surface"]
score: 8.0
evidence: "先挑一种有多套独立同窗浓度记录的物种，对照等权和由训练站估计的误差权重，检查留站偏差与权重排名稳定性。若仅更换参照就改变最可信来源，应暂缓采用固定精度排序。"
tldr: "Dorigo 等将主动微波、被动微波和模式土壤水分组成三套同步记录。通过统一尺度和比较三者的协方差，估计各自随机误差，再检验结果对第三份资料的依赖。"
source: "Hydrology and Earth System Sciences"
selection_source: "codex-subscription"
summary_format: "problem-oriented"
method: "优先看图 3。保留 ASCAT 和 AMSR-E C 波段产品，把第三个来源从 ERA-Interim 换成 GLDAS-NOAH。并排看误差图、两次估计之差和三者同时可用的样本数。"
result: "多数地区的误差空间格局相似，差异较大的区域往往共同样本较少。作者屏蔽了不足 100 组三元配对的区域，也指出达到这一数量仍可能不够。"
conclusion: "三套资料须测量可比的同一变量，经典方法还假设来源间误差不相关。共用输入、残留系统偏差和不同空间代表范围都会影响解释。"
pdf: "https://hess.copernicus.org/articles/14/2605/2010/hess-14-2605-2010.pdf"
critical_assessment: "阅读者推断｜替换第三方产品时，可用日期也可能随之改变。若误差排名反转，可限定四份资料都有效的共同日期再比较，并按季节分块重采样，区分来源依赖与抽样波动。"
differences: "浓度、累计沉降和 Vd 不是同一个量，无法直接组成三元配对。由同一浓度乘参数化 Vd 得到的沉降也不提供独立误差证据。资料不足时应直接报告缺口。"
---

[原文](https://hess.copernicus.org/articles/14/2605/2010/) · 非近期文献（按研究价值选入） · 已阅读全文

## 本文研究了什么？
Dorigo 等将主动微波、被动微波和模式土壤水分组成三套同步记录。通过统一尺度和比较三者的协方差，估计各自随机误差，再检验结果对第三份资料的依赖。

优先看图 3。保留 ASCAT 和 AMSR-E C 波段产品，把第三个来源从 ERA-Interim 换成 GLDAS-NOAH。并排看误差图、两次估计之差和三者同时可用的样本数。

多数地区的误差空间格局相似，差异较大的区域往往共同样本较少。作者屏蔽了不足 100 组三元配对的区域，也指出达到这一数量仍可能不够。

## 有哪些局限或隐含问题？
三套资料须测量可比的同一变量，经典方法还假设来源间误差不相关。共用输入、残留系统偏差和不同空间代表范围都会影响解释。

**隐含问题分析（阅读者推断）**

阅读者推断｜替换第三方产品时，可用日期也可能随之改变。若误差排名反转，可限定四份资料都有效的共同日期再比较，并按季节分块重采样，区分来源依赖与抽样波动。

## 对我的研究有什么用，哪里不同？
先挑一种有多套独立同窗浓度记录的物种，对照等权和由训练站估计的误差权重，检查留站偏差与权重排名稳定性。若仅更换参照就改变最可信来源，应暂缓采用固定精度排序。

**差异与迁移前提**

浓度、累计沉降和 Vd 不是同一个量，无法直接组成三元配对。由同一浓度乘参数化 Vd 得到的沉降也不提供独立误差证据。资料不足时应直接报告缺口。
