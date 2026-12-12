---
title: "01. 個人資産管理の概要と課題"
summary: "従来の資産管理の具体的な作業と残った課題から、システム化の目的を論じる。"
layer: "publication"
kind: "case"
section: "cases"
case_context: "personal"
case_specialty: "業務再設計・要求分析・システムアーキテクチャ"
status: "published"
public: true
lifecycle: "active"
published_at: "2026-11-28"
created_at: "2026-11-28"
last_updated: "2026-12-10"
entry_points: ["ai"]
tags: ["個人開発", "DX", "IT戦略・企画", "業務再設計", "ECRS", "システム方式設計", "運用設計"]
series: "asset-management-app-a-architecture"
series_title: "個人資産管理DX ― Excel管理からAI連携型システムへ"
order: 1
---

<span id="表計算で育ててきた管理体系" aria-hidden="true"></span>
<span id="管理体系の高度化が次の課題を生んだ" aria-hidden="true"></span>
<span id="記録する道具から判断を支える仕組みへ" aria-hidden="true"></span>
<span id="引き受ける範囲を決める" aria-hidden="true"></span>
<span id="従来の資産管理" aria-hidden="true"></span>
<span id="機能要求" aria-hidden="true"></span>
<span id="table-1-title" aria-hidden="true"></span>
<span id="何のためのシステムか" aria-hidden="true"></span>
<span id="表計算を使い込んだ知識が要件になった" aria-hidden="true"></span>
<span id="figure-1-title" aria-hidden="true"></span>
<span id="figure-1-caption" aria-hidden="true"></span>
<span id="投資判断に集中できる仕組みを自分で設計する" aria-hidden="true"></span>
<span id="表計算で蓄積した知識を要求へ継承する" aria-hidden="true"></span>
<span id="何をどのような条件で開発したか" aria-hidden="true"></span>
<span id="既存の管理知識を開発の土台にする" aria-hidden="true"></span>
<span id="開発前に採用する範囲の条件を置く" aria-hidden="true"></span>

## 1.1 管理の目的と従来の方法

私が行う個人資産管理の目的は、現在の保有額を記録することだけではない。目標配分との差、今後必要な現金、長期の資産形成、急落時の対応を把握し、投資判断を行うことである。日常の管理作業は、この判断に必要な情報をそろえるための手段である。

従来はExcel・Googleスプレッドシートを継続的に改良し、資産評価、配分、売買判定、保有方針、給与、長期シミュレーションを管理していた。数式による自動計算と条件判定も利用していた。図1は、そこで蓄積した管理項目と判断基準を単純化した例である。

<figure class="diagram diagram-static" aria-labelledby="portfolio-figure-1-title" aria-describedby="portfolio-figure-1-note"><a href="/assets/personal-asset-dx/portfolio-01-spreadsheet.webp" aria-label="従来の表計算による資産管理を拡大表示"><img src="/assets/personal-asset-dx/portfolio-01-spreadsheet.webp" alt="従来の表計算による資産管理。説明用に単純化した再現画像" width="1536" height="1024" loading="lazy" decoding="async" /></a><figcaption class="figure-caption"><p id="portfolio-figure-1-title" class="figure-title"><strong>図1　従来の表計算による資産管理</strong></p><p id="portfolio-figure-1-note" class="figure-note">※ 資産区分・目標配分・評価・判断条件の管理を、少数の項目に絞って示しています。 説明用の再現画像で、数値は架空データです。</p></figcaption></figure>

## 1.2 管理体系の高度化によって残った課題

管理項目が増えるにつれ、情報更新、数式と参照関係の維持、整合性確認、分析用の情報整理も必要となった。例えば配分を見直す際には、評価額だけでなく、今後の支払いと現金残高、設定した方針を合わせて確認する必要がある。個々の表で計算できても、判断の前に情報を準備し直す負担は残る。

私は、この準備作業を減らし、判断材料を同じ仕組みから得られるようにする必要があると考えた。従来の管理知識を捨てるのではなく、資産区分、計算ロジック、判断基準としてシステムへ継承する方針とした。

## 1.3 システム化の目的

開発対象は、著者自身がPC・Androidから利用する資産管理・投資判断支援Webアプリケーションである。私は業務要件とシステム要件を定め、AIを活用して一人で約1週間の初期開発を行った。その後も実利用と改修を継続している。

優先したのは利便性と保守性である。取得・計算・予測・情報提示をシステムへ移す一方、必要以上の機能と維持対象を増やさないことを目指した。本論文では、この目的をどのような要求と制約へ落とし、何を採用し、何を実装しないと判断したかを論じる。
