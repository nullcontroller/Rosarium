---
summary: "利用者に製品分類や専門用語を理解させず、自然な言葉と段階的な追加質問で解決へ導く画面と対話の設計を整理する。"
layer: publication
title: "06. 自己解決と有人対応をつなぐ顧客体験設計"
kind: case
section: cases
status: published
last_updated: "2026-12-03"
entry_points: [ai, dx]
primaryCategory: business-transformation
secondaryCategories: []
tags: [UX, UI, Natural Language Interface, 顧客体験]
published_at: "2026-09-28"
source:
  type: repository
  url: https://github.com/nullcontroller/Rosarium
series: customer-support-ai-dx
series_title: 生成AI / RAGによる顧客サポートDX
order: 6
---

顧客が問い合わせを始め、回答または有人対応へ進む利用体験を設計します。初期構想で目指す利用体験を示し、回答と有人対応を振り分ける判定は後続の章で評価します。

## 内部分類を利用者へ押し付けない

新規にQAを設計するとき、「印刷」「ネットワーク」「ドライバ」といったカテゴリや、接続方式、機種名を先に入力させる方式も選択肢になります。

しかし、困っている利用者が、原因や製品分類を理解しているとは限りません。

**顧客が普段使う言葉で問い合わせを始め、不足情報だけを対話で確認する方式を採用します。**
「印刷しても紙が出ない」といった表現を入口にします。
システムは入力済みの情報を読み取り、回答に不足する内容だけを追加質問します。

<figure class="diagram diagram-static" data-visual-enrichment="case-support-user-language"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-support-user-language-mobile-light.svg" width="320" height="426"><img class="diagram-light" src="/assets/visual-enrichment/case-support-user-language-desktop-light.svg" width="800" height="300" alt="顧客に原因や内部カテゴリの理解を先に求めず、普段の言葉を入口に入力済み情報を読み取り、不足情報だけを対話で確認する設計。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-support-user-language-mobile-dark.svg" width="320" height="426"><img class="diagram-dark" src="/assets/visual-enrichment/case-support-user-language-desktop-dark.svg" width="800" height="300" alt="顧客に原因や内部カテゴリの理解を先に求めず、普段の言葉を入口に入力済み情報を読み取り、不足情報だけを対話で確認する設計。" loading="lazy" decoding="async"></picture><figcaption>利用者の言葉から始め、不足する条件だけを確かめる</figcaption></figure>


## 対話で回答に必要な条件を確認する

問い合わせ内容だけでは回答できない場合、対象機種・利用環境・エラー表示などを追加質問します。顧客の回答に応じて次の質問を変え、必要な情報がそろった後に文書検索へ進む方式です。

特定の質問順序や画面部品、会話の保存方式は、公開記事では実装詳細を示しません。

<span id="チャットui自体を価値にしない"></span>

## チャット画面を作ること自体を目的にしない

**設計するのはチャット画面ではなく、回答か専門対応へ迷わず進める業務の入口です。**
利用者がシステム内部の構造を理解しなくても問い合わせを始められ、必要な確認を進め、回答または有人対応へ到達できる流れにします。

顧客の利用体験は、業務の流れを顧客自身が使える形へ具体化することで設計します。

## 解決できない場合も次の行動を示す

AIが止まったときに「回答できません」だけを返すと、顧客は失敗理由も次の手段も分かりません。
停止理由に応じて、追加情報の確認、公開文書への案内、有人窓口への移行を提示します。

ただし、停止理由を解消できないまま質問を繰り返し、見かけ上だけ会話を続けることは避けます。

機種を選べる場合には選択肢も併用し、自然言語だけへ限定しません。条件が得られない場合の質問終了基準や、入力補助・読み上げの利用しやすさは、利用者による評価で確認する対象です。回答を表示しただけで自己解決と数えず、解決確認、離脱、再問い合わせを区別します。

有人対応時の受渡し条件は[第05章](/cases/customer-support-ai-dx/human-handoff/)の設計へ接続します。

<figure class="diagram diagram-static" data-visual-enrichment="case-support-next-action"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-support-next-action-mobile-light.svg" width="320" height="515"><img class="diagram-light" src="/assets/visual-enrichment/case-support-next-action-desktop-light.svg" width="800" height="300" alt="追加情報の確認、公開文書の案内、有人窓口への移行を停止理由に応じて提示する。条件不足のまま質問を繰り返さず、回答表示と自己解決も区別する。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-support-next-action-mobile-dark.svg" width="320" height="515"><img class="diagram-dark" src="/assets/visual-enrichment/case-support-next-action-desktop-dark.svg" width="800" height="300" alt="追加情報の確認、公開文書の案内、有人窓口への移行を停止理由に応じて提示する。条件不足のまま質問を繰り返さず、回答表示と自己解決も区別する。" loading="lazy" decoding="async"></picture><figcaption>停止した理由に応じて、次の行動を示す</figcaption></figure>

