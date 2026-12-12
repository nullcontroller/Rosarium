---
title: "03. システム方式の比較検討と設計判断"
summary: "情報取得、自動化、取引境界、基盤、JSON、共通計算、外部AI連携の採用理由と許容した制約を論じる。"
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
order: 3
---

<span id="急落してから初めて対応を考えない" aria-hidden="true"></span>
<span id="行動の条件を現金の条件と結び付ける" aria-hidden="true"></span>
<span id="人間が落ち着いて判断できる環境を設計する" aria-hidden="true"></span>
<span id="残高が分かるだけでは使える金額は決まらない" aria-hidden="true"></span>
<span id="実績と予定を混ぜない" aria-hidden="true"></span>
<span id="市場の下落に備え行動条件を整理する" aria-hidden="true"></span>
<span id="長期シミュレーションを予言にしない" aria-hidden="true"></span>
<span id="配分の調整要否を判断できるようにする" aria-hidden="true"></span>
<span id="figure-5-title" aria-hidden="true"></span>
<span id="figure-5-caption" aria-hidden="true"></span>
<span id="現金と将来収支を一つの時間軸で見る" aria-hidden="true"></span>
<span id="figure-3-title" aria-hidden="true"></span>
<span id="figure-3-caption" aria-hidden="true"></span>
<span id="長期の計画をアプリ内で比較する" aria-hidden="true"></span>
<span id="暴落を予測するのではなく自分の判断に備える" aria-hidden="true"></span>
<span id="figure-4-title" aria-hidden="true"></span>
<span id="figure-4-caption" aria-hidden="true"></span>
<span id="日々の確認を同じ情報から行う" aria-hidden="true"></span>
<span id="portfolio-figure-2-title" aria-hidden="true"></span>
<span id="portfolio-figure-2-note" aria-hidden="true"></span>
<span id="現金と将来収支を手作業で組み直さない" aria-hidden="true"></span>
<span id="portfolio-figure-3-title" aria-hidden="true"></span>
<span id="portfolio-figure-3-note" aria-hidden="true"></span>
<span id="急落を予測するのではなく自分の判断に備える" aria-hidden="true"></span>
<span id="portfolio-figure-4-title" aria-hidden="true"></span>
<span id="portfolio-figure-4-note" aria-hidden="true"></span>
<span id="自動化の可能性を調べ採用する範囲を決める" aria-hidden="true"></span>
<span id="使い続けられる構成を選ぶ" aria-hidden="true"></span>
<span id="実装しないことも設計判断に含める" aria-hidden="true"></span>

## 3.1 必要な鮮度から情報取得と自動化を選ぶ

私は、銀行口座情報、場中の株価、カード支払情報を可能な限り自動取得することを検討した。しかし、調べた無料の取得方式では、これらを含む全面的な自動化を実現できなかった。有料API等を利用する案もあったが、個人の管理のために継続費用を負担するほどの必要性はないと判断した。これは今回の検討範囲での結果であり、すべての金融サービスで無料取得が不可能という一般論ではない。

一方、私の利用目的は長期の資産形成と資金計画であり、場中価格を常時確認して取引することではない。そこで、金融商品の価格は一日遅れを基本に定期取得する方式を採用した。必要な鮮度を無料の取得手段で確保し、手動更新を減らせるためである。場中の変化を評価へ即時反映できない制約は、この利用目的に照らして許容した。休場日や公表時点の違いは残るため、取得日時だけでなく価格の基準日と取得状態を確認する。

自動化範囲は、全面手動管理を続ける場合と、完全自動化を目指す場合の中間に置いた。給与や固定費は登録済み情報を再利用し、評価・配分・予測は自動計算する。変動するカード支払額だけは月1回入力する方式とした。この入力をなくすために有料の連携や保守対象を増やすより、既存情報を繰り返し入力しなくてよいことを重視したのである。

資金移動も、アプリ内の振替記録と両残高をワンボタンでまとめて更新する方式とした。複数箇所を別々に更新する手間と不整合を減らし、現金残高・将来収支を別途計算する準備を抑えられる。ただし月1回の入力と、実際の残高との確認は人に残る。入力を完全になくすことより、十分な利便性を低い継続負担で得ることを優先した判断である。

## 3.2 投資判断支援と金融取引を分離する

システムが注文や送金まで実行すれば、認証情報、取引確認、二重実行、通信障害時の取引状態を扱う責務が加わる。私が求めたのは判断材料の準備であり、取引実行の自動化ではない。そこで、自動売買、証券会社への注文、銀行口座操作、送金・振込、金融機関側のデータ変更を対象外とした。

実際の金融取引は、私自身が金融機関のサービスを利用して行う。情報参照と管理に責務を限定するため、アプリの不具合から直接、意図しない注文や送金が実行される経路を持たない。一方で、人が別のサービスで取引を行う手順は残り、誤った情報を見て判断するリスクも消えない。この境界を設けても、金融計算とデータ整合性の品質は必要である。

## 3.3 既存PCとWeb方式で基盤を限定する

基盤には、既存のWindows PC上で動かすローカルサーバーを採用した。追加のサーバー契約を行わず、保存先と運用対象を自身で管理できるためである。個人利用に必要な範囲へ基盤を限定できるが、PC停止中には利用できない。長期の資産管理では取引実行の常時処理を要求しないため、この停止制約を許容した。PCやネットワークの維持、復旧への備えまで不要になるわけではない。

PCとAndroidの双方で使う要求には、HTML・CSS・JavaScriptによるWeb画面とPython側の管理・計算を組み合わせた。端末ごとに独立したアプリを維持せず、サーバー側のデータと金融計算を共通利用できる。変更の主な対象を一つの仕組みに集められる点を重視した。アプリ側はPWA利用にも対応するが、サーバーや利用経路が使えないときに全機能が動く構成ではない。

この構成では、基盤と画面の運用を自身で引き受ける。利用範囲が拡大し、常時稼働や多数端末での利用が必要になれば、基盤の選択を再評価する必要がある。

## 3.4 JSON正本と共通金融計算を、品質対策と一体で設計する

金融データの正本にはJSONを採用した。個人利用の規模と運用条件であれば、独立したデータベースサーバーを構築・維持せず、保存対象を把握し、ファイル単位でバックアップと読み戻しを扱えるためである。保有数量、価格、予定収支、方針と、それらから得る評価・配分・予測を分ける構成とした。

ただし、JSONという形式だけでは複数端末の保存競合や途中書込み、関連データの不整合は防げない。読み取った更新番号（revision）を保存時に照合し、古い画面による上書きを検出する。関連データは世代単位で整合させ、確定した状態を参照する方式とした。データベース運用を増やさない代わりに、保存側でこの整合性を確保する責務を引き受けたのである。利用者数やデータ規模が変われば、保存方式の再評価も必要となる。

また、同じ資産が画面とレポートで異なる額になることを避けるため、金融計算を共通ロジックへ集約した。計算仕様の変更箇所をまとめ、複数箇所で同じ式を維持する負担を抑えられる。一方、共通処理に誤りがあれば複数機能へ波及する。共通化を正しさの証明とせず、元の数量・価格からの独立検算と、利用箇所をまたぐ回帰検証を組み合わせる設計とした。

## 3.5 AIとの直接接続を持たず、情報出力を境界にする

生成AIを内蔵すれば、画面内で分析を参照できる利便性を得られる。しかし、API・認証・料金・モデル変更・出力品質・障害対応が維持対象となる。私は既に外部AIを利用できるため、同等の分析を資産管理システム内へ実装する必要性は低いと判断した。

そこで、資産・収支・方針・計画・予測・整合性検証結果をMarkdownへ出力し、必要なときに手動で提供する方式を選んだ。図2は情報の構造、図3はその受渡しで分けた責務を示す。

<figure class="diagram diagram-static" aria-labelledby="portfolio-figure-5-title" aria-describedby="portfolio-figure-5-note"><a href="/assets/personal-asset-dx/portfolio-05-markdown.webp" aria-label="外部AIへの情報提供に用いるMarkdownレポートを拡大表示"><img src="/assets/personal-asset-dx/portfolio-05-markdown.webp" alt="外部AIへの情報提供に用いるMarkdownレポート。説明用に単純化した再現画像" width="1536" height="1024" loading="lazy" decoding="async" /></a><figcaption class="figure-caption"><p id="portfolio-figure-5-title" class="figure-title"><strong>図2　外部AIへの情報提供に用いるMarkdownレポート</strong></p><p id="portfolio-figure-5-note" class="figure-note">※ 出力項目の一部を短く示した例です。表示プレビュー機能ではなく、共有前に内容と範囲を確認するための構造化テキストです。 説明用の再現画像で、数値は架空データです。</p></figcaption></figure>

<figure class="diagram diagram-static" aria-labelledby="portfolio-figure-6-title" aria-describedby="portfolio-figure-6-note"><a href="/assets/personal-asset-dx/portfolio-06-responsibilities.webp" aria-label="システム・外部AI・人間の責務分離を拡大表示"><img src="/assets/personal-asset-dx/portfolio-06-responsibilities.webp" alt="システム・外部AI・人間の責務分離。説明用に単純化した再現画像" width="1536" height="1024" loading="lazy" decoding="async" /></a><figcaption class="figure-caption"><p id="portfolio-figure-6-title" class="figure-title"><strong>図3　システム・外部AI・人間の責務分離</strong></p><p id="portfolio-figure-6-note" class="figure-note">※ 金融計算、外部AIによる考察、人間の検証と意思決定を分けます。外部AIへの受け渡しは手動で行います。 説明用の再現画像で、数値は架空データです。</p></figcaption></figure>

この方式ではAI用の有料APIや直接接続を維持せず、モデル変更を金融計算の改修へ直結させない。外部AIを利用できないときも、主要な管理・計算はAIの応答を待たずに使える。提供操作が手動となる制約は、必要な場面で分析を行う使い方に照らして許容した。ただし、Markdownの出力仕様、共有する情報の機密性、分析結果の検証は管理対象として残る。MCP連携は試験段階であり、この運用は自動送信ではない。

## 3.6 必要な範囲で実装を止める

以上の判断により、全面的な金融情報取得、リアルタイム取引、金融取引の自動実行、AIの直接内蔵、個人利用に不要な大規模基盤や多人数向けの複雑な構成は持たせなかった。難易度を下げること自体ではなく、追加価値に見合わない仕様・依存関係・テスト・障害対応を増やさないことが目的である。

必要な業務要件を満たす範囲に絞れば、開発と継続保守の対象を限定できる。一方、月次入力、PC停止、手動のAI提供という制約は残る。私は個人利用としてそれらを引き受け、金融計算、データ保全、復旧に必要な仕組みは維持することとした。
