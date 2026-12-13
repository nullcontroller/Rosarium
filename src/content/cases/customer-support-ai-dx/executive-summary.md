---
summary: "企画部からの相談を受け、問い合わせ対応の工数削減と専門判断を必要とする業務の維持を両立する取り組みを始めました。業務の背景と著者の担当範囲を示します。"
layer: publication
title: "01. 顧客サポート業務の課題とプロジェクトの始まり"
kind: case
section: cases
status: published
created_at: "2026-09-28"
last_updated: "2026-12-13"
entry_points: [ai, dx]
primaryCategory: business-transformation
secondaryCategories: []
tags: [Applied AI, DX, RAG, HITL, System Architecture]
published_at: "2026-09-28"
source:
  type: repository
  url: https://github.com/nullcontroller/Rosarium
series: customer-support-ai-dx
series_title: 生成AI / RAGによる顧客サポートDX
order: 1
---

<a id="summary-企画部門からの業務改善提案を受けシステムアーキテクトとして初期要件と機能分担を整理し第1回pocからrag管理基盤の構築第2回pocへ進む流れを示しますlayer-publicationtitle-01-顧客サポートの課題と設計範囲kind-casesection-casesstatus-publishedcreated_at-2026-09-28last_updated-2026-11-27entry_points-ai-dxprimarycategory-business-transformationsecondarycategories-tags-applied-ai-dx-rag-hitl-system-architecturepublished_at-2026-09-28sourcetype-repositoryurl-httpsgithubcomnullcontrollerrosariumseries-customer-support-ai-dxseries_title-生成ai--ragによる顧客サポートdxorder-1" aria-hidden="true"></a>
<a id="担当範囲と事例の主題" aria-hidden="true"></a>
<a id="私が具体化した要件と設計" aria-hidden="true"></a>
<a id="何を設計したケースか" aria-hidden="true"></a>
<a id="方式設計の判断" aria-hidden="true"></a>
<a id="設計と評価の進め方" aria-hidden="true"></a>

顧客から質問が届くたびに、担当者が利用状況を確認し、製品資料を調べて回答する。この業務の一部を自動化し、担当者が個別判断の必要な問い合わせへ集中できるようにする取り組みです。企画部から相談を受け、私は業務分析、要件の具体化、方式の検証、検索設計の改善、継続利用のための運用保守設計に携わりました。

## 問い合わせ対応には、資料の検索以外にも判断があった

対象は複合機・プリンタの顧客サポート業務です。CS部の8人が、月1,500件の問い合わせに月400時間を要していました。担当者は製品仕様書、FAQ、障害情報を調べ、必要なら顧客へ追加確認を行っていました。専用の問い合わせ支援システムがある状態からの改修ではなく、新しいQAとRAG管理を設計した事例です。

例えば、印刷できないという説明だけでは、どの製品の、どの版数で、どの接続方法を使っているかが分かりません。担当者は状況を確認してから、顧客へ適用できる根拠を選ぶ必要がありました。この例は業務の説明用であり、特定の障害発生を示すものではありません。

資料に手順があっても、その操作が顧客業務へ与える影響を判断する場合があります。資料を見つけること、正しい条件の情報を選ぶこと、自動回答してよいかを決めることは、それぞれ異なる仕事です。

## 人員と残業の制約から、業務の分担を変える必要があった

企画部からは、8人から6人への体制見直しと残業抑制を踏まえ、問い合わせ対応工数を月300時間以下にする要求がありました。担当者は問い合わせだけでなく、FAQ更新や製品に関する確認も行っており、単に一人当たりの対応件数を増やす方法では負担が残ります。

そこで、既存資料を根拠に回答でき、個別の専門判断を必要としない問い合わせを自動化する方針を具体化しました。設定変更の影響判断や、根拠不足で製品担当者へ確認すべき仕事はCS部に残します。自動回答件数を増やすことだけを目標にせず、従来必要だった判断を失わないことを業務要件としました。

<figure class="diagram diagram-static" aria-labelledby="qa-work-division-caption"><a href="/diagrams/support-explanation/work-division-wide-light.svg" aria-label="従来の有人対応と、QA・CSの分担を拡大表示"><img src="/diagrams/support-explanation/work-division-wide-light.svg" width="640" height="320" alt="従来の有人対応と、QA・CSの分担。業務の分担を示す構想の模式図です。自動回答率や本番での達成状況を示すものではありません。" loading="lazy" decoding="async" /></a><figcaption id="qa-work-division-caption"><strong>従来の有人対応と、QA・CSの分担</strong><p>業務の分担を示す構想の模式図です。自動回答率や本番での達成状況を示すものではありません。</p></figcaption></figure>

## 私の担当は、業務要件から検証・改善・保守設計まで

私はCS部への聞き取りを通じて、問い合わせの性質、回答根拠、判断の要否、工数を整理しました。その要件を実現する手段として生成AIと製品文書の検索を組み合わせ、初期方式を第1回PoCで評価しました。

第1回PoCでは目標を達成できず、検索結果の意味的な近さだけでは回答根拠の適合性を保証できないと分かりました。そこで、対象製品・版数・利用環境を検索条件へ変換するメタデータ設計を行い、第2回PoCで改善効果を確認しました。その後、継続利用のための生成・承認・更新管理を設計しました。

企画部の業務目標、CS部の業務判断、製品担当者の文書確認、著者による分析・設計を区別します。プロジェクト全体を著者一人で担当したという説明ではありません。

## このBookで確認できること

業務分析から、システム要件、利用場面、回答と有人対応の分担、初期PoC、原因分析、検索方式の改善、再検証、運用保守の順に説明します。PoCで確認した成果と、設計した機能、本番で未確認の効果を分けて示します。
