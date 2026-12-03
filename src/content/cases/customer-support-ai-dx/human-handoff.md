---
summary: "会話履歴、機種、環境、エラー、確認済み事項、検索結果、参照文書を失わず、AIから人間へ対応を継続する設計を示す。"
layer: publication
title: "05. 有人対応への引継ぎと責務分担"
kind: case
section: cases
status: published
last_updated: "2026-12-03"
entry_points: [ai, dx]
primaryCategory: business-transformation
secondaryCategories: []
tags: [HITL, Human Handoff, UX, Workflow]
published_at: "2026-09-28"
source:
  type: repository
  url: https://github.com/nullcontroller/Rosarium
series: customer-support-ai-dx
series_title: 生成AI / RAGによる顧客サポートDX
order: 5
---

初期構想では、自動回答できない問い合わせを人間へ引き継ぎ、収集した情報から対応を続ける経路を設けます。本章は引継ぎ時に必要な情報と担当者の役割を示します。振り分け判定そのものの評価と強化は第07・09章で扱います。

## 一次調査を引き継ぎ、専門対応へつなぐ

従来は、サポート担当者が問い合わせを受けてから、不足情報の確認、仕様書の検索、原因の切分け、回答作成を行っていました。
QAシステムの構想では、追加質問による情報収集と根拠文書の検索を先に行います。
自動回答を確定できない場合は、AIが収集・調査した情報を担当者へ渡し、担当者が未解決事項から専門調査を続けて回答します。
**一次調査の結果を保持し、担当者が未解決事項から調査を再開できる方式を設計します。**

<figure class="diagram diagram-static" data-visual-enrichment="case-support-primary-investigation"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-support-primary-investigation-mobile-light.svg" width="320" height="426"><img class="diagram-light" src="/assets/visual-enrichment/case-support-primary-investigation-desktop-light.svg" width="800" height="307" alt="QAの構想では追加質問と根拠検索を先に行い、自動回答を確定できない場合には一次調査の結果を担当者へ渡す。担当者は未解決事項から専門調査を続ける。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-support-primary-investigation-mobile-dark.svg" width="320" height="426"><img class="diagram-dark" src="/assets/visual-enrichment/case-support-primary-investigation-desktop-dark.svg" width="800" height="307" alt="QAの構想では追加質問と根拠検索を先に行い、自動回答を確定できない場合には一次調査の結果を担当者へ渡す。担当者は未解決事項から専門調査を続ける。" loading="lazy" decoding="async"></picture><figcaption>調査済みの情報を残し、未解決事項から引き継ぐ</figcaption></figure>


## 「分からなければ人間へ」だけでは足りない

AIが回答できないときに有人窓口を案内するだけでは、顧客は問い合わせを最初から説明し直すことになります。
担当者も長い会話履歴を読み直し、どこまで確認済みかを探さなければなりません。

この状態では、AIとの対話がそのまま追加負担になります。
人間が途中から判断を引き継ぐには、担当者の変更だけでなく、システムが集めた顧客情報と調査結果の受渡しが必要です。

<span id="引き継ぐ情報"></span>
<span id="handoff-packetを契約として定義する"></span>

## 引継ぎ情報と対応の再開位置

引継ぎ内容を会話ログの添付にせず、担当者が次の判断を始められる構造へします。

引継ぎ情報はAIが作る要約だけでは成立しません。
機種ID、文書ID、版、停止理由のような構造化項目はシステムが保持し、要約はそれらを読む補助として生成します。

<div data-case-diagram="support-human-handoff"></div>

<div data-case-diagram="support-handoff-information"></div>

自動回答できない理由と、確認できたこと・未解決のことを分けて担当者へ渡します。CS部は問い合わせ、追加質問の結果、参照文書を受け取り、未解決事項から対応を続けます。
根拠不足で既存情報から回答できない場合は、CS部を通じて開発担当者等へ確認します。

<figure class="diagram diagram-static" data-visual-enrichment="case-support-handoff-package"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-support-handoff-package-mobile-light.svg" width="320" height="423"><img class="diagram-light" src="/assets/visual-enrichment/case-support-handoff-package-desktop-light.svg" width="800" height="460" alt="機種ID、文書ID、版、停止理由等はシステムで保持し、AIの要約は構造化情報を読む補助とする。確認済み事項と未解決事項を分け、調査の再開位置を示す。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-support-handoff-package-mobile-dark.svg" width="320" height="423"><img class="diagram-dark" src="/assets/visual-enrichment/case-support-handoff-package-desktop-dark.svg" width="800" height="460" alt="機種ID、文書ID、版、停止理由等はシステムで保持し、AIの要約は構造化情報を読む補助とする。確認済み事項と未解決事項を分け、調査の再開位置を示す。" loading="lazy" decoding="async"></picture><figcaption>要約だけでなく、対象・根拠・停止理由を渡す</figcaption></figure>


## 担当者が調査の続きを行う

1. AIが収集した顧客情報と調査結果を確認する。
2. AIが参照した根拠文書と、その対象機種への適合性を確認する。
3. 未解決事項と未確認の条件を把握する。
4. 回答候補を正式な案内に使ってよいか判断し、必要に応じて追加調査や開発部門への確認を行う。
5. 調査結果を踏まえて顧客へ回答する。

**担当者はAIの回答を承認するだけでなく、情報収集・一次調査の続きを引き受けます。**
確認済みの事実、検索で得た候補、未確認情報を分け、AIの推測を事実として扱わないことが前提です。

## 担当者向け画面

長い対話をそのまま表示するだけでなく、「確認済み情報」と「追加確認が必要な情報」を分けます。
対象機種、接続方法、エラー、実施済みの対処、参照文書を一覧できれば、担当者は資料の適用可否や回答候補の妥当性を判断する位置を把握できます。

AIの要約だけに依存せず、元の会話と参照文書へ戻れることも必要です。
**要約から元の会話と参照文書へ戻れることを、引継ぎの条件にします。**

受渡しの成立条件も設計に含めます。受付先で問い合わせIDと必要項目の受領を確認できてから「引継ぎ済み」と表示し、送信だけでは成功としません。重複送信、受渡し失敗時の再送・代替窓口は設計で扱う条件です。顧客情報や会話には閲覧権限と保存期間を定め、担当者が原文を確認できることと無制限に保存することを分けます。

## 顧客側の体験

顧客側にも「これまでに確認した内容を担当者へ引き継ぎました」と示します。
引継ぎが見えなければ、同じ説明を求められる不安が残るからです。

AIから人間への移行は、自己解決できなかった後の退避先ではありません。
低リスクな自己解決と専門対応を一つのサービスとして接続する、主要な業務の流れです。

引継ぎの品質は、転送件数ではなく、担当者がどこから調査を再開できたか、顧客へ同じ説明を求めたか、根拠と停止理由を追跡できたかで評価します。
