---
summary: "意味的に近い文書と顧客に適用できる文書を区別し、CS部の判断条件を節単位のメタデータへ変換しました。検索対象制御、自動回答可否、有人引継ぎの設計判断を説明します。"
layer: publication
title: "07. 目標未達の原因を分析し、検索方式を再設計する"
kind: case
section: cases
status: published
created_at: "2026-10-19"
last_updated: "2026-12-13"
entry_points: [ai, dx]
primaryCategory: continuous-value
secondaryCategories: [system-transformation]
tags: [PoC, AI Evaluation, RAG, 業務成立性]
published_at: "2026-10-19"
source:
  type: repository
  url: https://github.com/nullcontroller/Rosarium
series: customer-support-ai-dx
series_title: 生成AI / RAGによる顧客サポートDX
order: 7
---

<a id="summary-利用者に製品分類や専門用語を理解させず自然な言葉と段階的な追加質問で解決へ導く画面と対話の設計を整理するlayer-publicationtitle-06-自己解決と有人対応をつなぐ顧客体験設計kind-casesection-casesstatus-publishedcreated_at-2026-09-28last_updated-2026-11-27entry_points-ai-dxprimarycategory-business-transformationsecondarycategories-tags-ux-ui-natural-language-interface-顧客体験published_at-2026-09-28sourcetype-repositoryurl-httpsgithubcomnullcontrollerrosariumseries-customer-support-ai-dxseries_title-生成ai--ragによる顧客サポートdxorder-6" aria-hidden="true"></a>
<a id="チャットui自体を価値にしない" aria-hidden="true"></a>
<a id="内部分類を利用者へ押し付けない" aria-hidden="true"></a>
<a id="対話で回答に必要な条件を確認する" aria-hidden="true"></a>
<a id="チャット画面を作ること自体を目的にしない" aria-hidden="true"></a>
<a id="解決できない場合も次の行動を示す" aria-hidden="true"></a>

<a id="summary-会話履歴機種環境エラー確認済み事項検索結果参照文書を失わずaiから人間へ対応を継続する設計を示すlayer-publicationtitle-05-有人対応への引継ぎと責務分担kind-casesection-casesstatus-publishedcreated_at-2026-09-28last_updated-2026-11-27entry_points-ai-dxprimarycategory-business-transformationsecondarycategories-tags-hitl-human-handoff-ux-workflowpublished_at-2026-09-28sourcetype-repositoryurl-httpsgithubcomnullcontrollerrosariumseries-customer-support-ai-dxseries_title-生成ai--ragによる顧客サポートdxorder-5" aria-hidden="true"></a>
<a id="引き継ぐ情報" aria-hidden="true"></a>
<a id="handoff-packetを契約として定義する" aria-hidden="true"></a>
<a id="一次調査を引き継ぎ専門対応へつなぐ" aria-hidden="true"></a>
<a id="分からなければ人間へだけでは足りない" aria-hidden="true"></a>
<a id="引継ぎ情報と対応の再開位置" aria-hidden="true"></a>
<a id="担当者が調査の続きを行う" aria-hidden="true"></a>
<a id="担当者向け画面" aria-hidden="true"></a>
<a id="顧客側の体験" aria-hidden="true"></a>

<a id="summary-問い合わせの性質を分け対話と根拠検索はaiへ資料の適用可否や回答候補の採否は人間へ残す初期の責任分担を整理しますlayer-publicationtitle-03-何をaiに任せ何を人間に残したかkind-casesection-casesstatus-publishedcreated_at-2026-09-28last_updated-2026-11-24entry_points-ai-dxprimarycategory-business-transformationsecondarycategories-system-transformationtags-applied-ai-hitl-責任境界-業務設計published_at-2026-09-28sourcetype-repositoryurl-httpsgithubcomnullcontrollerrosariumseries-customer-support-ai-dxseries_title-生成ai--ragによる顧客サポートdxorder-3" aria-hidden="true"></a>
<a id="responsibility-boundary" aria-hidden="true"></a>
<a id="システムの全体構成" aria-hidden="true"></a>
<a id="システム要件と機能分担" aria-hidden="true"></a>
<a id="問い合わせを一律に自動化しない" aria-hidden="true"></a>
<a id="aiqaシステム人間知識基盤の役割" aria-hidden="true"></a>
<a id="新規開発で整備するもの" aria-hidden="true"></a>
<a id="問い合わせごとに回答の責任を分ける" aria-hidden="true"></a>
<a id="採用しなかった境界" aria-hidden="true"></a>
<a id="委任レベルを変える" aria-hidden="true"></a>

<a id="071-開発したqaシステムを評価する" aria-hidden="true"></a>
<a id="072-評価条件と判定基準" aria-hidden="true"></a>
<a id="073-誤検索と誤自動回答を別の問題として捉える" aria-hidden="true"></a>
<a id="074-検索対象と回答許可の制御が必要と判断する" aria-hidden="true"></a>
<a id="実際の評価に先立ち確定すること" aria-hidden="true"></a>
<a id="評価指標を読み分ける" aria-hidden="true"></a>
<a id="071-検索品質の初回評価で72を確認した" aria-hidden="true"></a>
<a id="summary-第1回pocで回答正答率72を確認意味的には近くても製品版数利用環境が異なる文書を取得する問題を検索用データの管理方式から見直しますlayer-publicationtitle-07-第1回pocの課題分析kind-casesection-casesstatus-publishedcreated_at-2026-10-19last_updated-2026-11-24entry_points-ai-dxprimarycategory-continuous-valuesecondarycategories-system-transformationtags-poc-ai-evaluation-rag-業務成立性published_at-2026-10-19sourcetype-repositoryurl-httpsgithubcomnullcontrollerrosariumseries-customer-support-ai-dxseries_title-生成ai--ragによる顧客サポートdxorder-7" aria-hidden="true"></a>
<a id="071-第1回pocで72を確認した" aria-hidden="true"></a>
<a id="074-他の指標と測定範囲を分ける" aria-hidden="true"></a>
<a id="072-意味的な関連性と業務上の適合性が異なる" aria-hidden="true"></a>
<a id="071-第1回pocで確認した問題" aria-hidden="true"></a>
<a id="072-質問に似ていることと顧客に使えることは異なる" aria-hidden="true"></a>
<a id="073-プロンプト調整からデータ管理の課題へ捉え直す" aria-hidden="true"></a>

第1回PoCの課題は、問い合わせに似た文書を取得しても、その顧客への回答に使えるとは限らないことでした。私は、CS部が回答根拠を選ぶときの条件を整理し、対象製品・版数・利用環境によって検索範囲を制御する方式を設計しました。

## 意味の近さだけでは、顧客に適用できる情報を選べない

製品の機能や操作手順が似ていれば、別製品や異なる版数の文書も意味的には近くなります。しかし、同じ症状を説明していても、その手順が顧客の製品に存在するとは限りません。検索結果の関連性と、業務上の適合性は別の条件でした。

例えば、一つのマニュアルにUSB接続と無線LAN接続の説明がある場合、USB接続の問い合わせへ無線LAN向けの手順を返しても解決できません。

<div data-case-diagram="support-poc-evaluation"></div>

| 確認すること | 判断する内容 | 満たしても残る課題 |
| --- | --- | --- |
| 意味的な関連性 | 質問と文書の内容が近いか | 別製品・旧版・別環境の情報かもしれない |
| 業務上の適合性 | 対象製品・版数・利用環境に使えるか | 専門判断を必要とするかもしれない |
| 自動回答の許可 | 根拠があり、人間の個別判断なしで案内してよいか | 条件が確認できなければ有人対応が必要 |

## 回答の文章と、回答に使った情報を分けて考える

初期方式は、検索した製品情報文書を生成AIへ渡して回答を作るものでした。目標未達の原因を調べるため、生成された回答と、その根拠に用いた情報を分けて考えました。

回答文が参照文書に沿っていても、その文書の適用条件が問い合わせと異なれば、業務上は誤った案内になります。文章表現の調整だけでは、根拠の選択を誤る問題を解消できません。そこで、回答根拠として取得した情報と、問い合わせ条件の対応に着目しました。

CS部は顧客へ案内する前に、その資料を今回の問い合わせへ適用できるか確認しています。私は、この確認を回答生成後の評価だけに頼らず、根拠を取得する検索段階へ組み込む必要があると判断しました。

## 検索対象の制御を対策に選んだ理由

ベクトル検索には、顧客の言い方と文書の用語が異なっていても関連情報を探せる利点があります。一方、意味の近さから適用可能な製品や環境まで確定することはできません。意味検索を捨てるのではなく、その前提となる検索範囲を業務条件で限定する方式を選びました。

検索時には、属性が問い合わせ条件に合う節へ対象を限定し、その範囲でベクトル検索を行います。生成AIへの指示文だけで対象製品を指定する方式と比べ、回答根拠として取得する情報そのものを検索側で制御できます。

ただし、一つの製品文書の中でも節によって接続方式などの適用条件は変わります。文書全体に同じ属性を付けるだけでは、USB接続と無線LAN接続の説明を分けられません。そこで、属性を節単位で管理し、適用範囲を区別できる粒度にしました。

## CS部の根拠選択を、システムが使える条件へ変換する

CS部への聞き取りで、回答根拠の選択には対象製品、版数、利用環境の確認が必要だと整理しました。担当者が文書を読みながら行っていたこの照合を、検索処理にも反映する必要がありました。

そこで、文書の適用条件を属性情報として持たせました。この検索に利用する属性情報がメタデータです。対象製品と版数に加え、OSや接続方式など、その節の説明が成立する利用環境を扱います。質問と意味が近いかを判定する前に、回答に使える範囲を制限する役割です。

問い合わせ側でも対象条件を確認し、条件が不足したまま全製品へ広げて回答しないようにします。条件を特定できなければ追加確認を行い、それでも回答根拠を確定できない場合はCS部へ引き継ぐ設計です。
