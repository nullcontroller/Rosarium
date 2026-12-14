# 思想の重複・欠落分析

中心主張の一致と、技術語の共通性を分けて評価した。以下の抜粋は所在を示すもので、評価対象は各版の本文全体である。

## [E23](https://github.com/nullcontroller/Rosarium/blob/66073b7037c42df37c8d4ce6eb3c91444066661d/src/content/essays/ai-investment-value-cost-evolution.md) と [E35](https://github.com/nullcontroller/Rosarium/blob/990d81ae5d350f359d1728266e1df56ce7adebd9/src/content/essays/it-strategy-and-not-building.md)
「summary: "自律化率ではなく、得られる価値と総コストからAI投資を判断する。標準AI環境を比較基準に、追加開発の便益、人間の判断、技術進化への追随と撤退の負担を考える。"」[本文](https://github.com/nullcontroller/Rosarium/blob/66073b7037c42df37c8d4ce6eb3c91444066661d/src/content/essays/ai-investment-value-cost-evolution.md#L3)

「| 得られる価値 | 独自対応が生む価値 | 利用開始の早さと標準機能の価値 | ほかの仕事へ回せる資源と、失う機会 |」[本文](https://github.com/nullcontroller/Rosarium/blob/990d81ae5d350f359d1728266e1df56ce7adebd9/src/content/essays/it-strategy-and-not-building.md#L126)

標準AI環境を基準に追加開発の便益を測る考え方、確認・修正を含むTCO、移行・廃止は現行E35に継承。独立復活より、投資する範囲を判断する論証として維持する。

## [E29](https://github.com/nullcontroller/Rosarium/blob/b173fadd13cd1809f80f6adb7809625a966c14af/src/content/essays/ai-use-and-operation.md) と [E02](https://github.com/nullcontroller/Rosarium/blob/50206b1b910eb1c2a13a1abf93dfe590099e1f55/src/content/essays/ai-capability-and-organization.md)
「lifecycle_reason: "技術と組織の更新周期差、判断能力の見えにくさ、運用負担集中の考察を連載「AI活用の本質を問う」第6回へ統合した。統合先：/essays/ai-capability-and-organization/。旧本文と公開履歴を保存する。"」[本文](https://github.com/nullcontroller/Rosarium/blob/b173fadd13cd1809f80f6adb7809625a966c14af/src/content/essays/ai-use-and-operation.md#L10)

「summary: "AIの性能向上と組織の成果を区別し、利用者の能力だけでなく情報・業務・権限・責任・評価の制約を考える。AIの進歩を前提に仕事の仕組みを再設計する条件を論じる。"」[本文](https://github.com/nullcontroller/Rosarium/blob/50206b1b910eb1c2a13a1abf93dfe590099e1f55/src/content/essays/ai-capability-and-organization.md#L3)

利用の民主化と業務運用能力の民主化は区別されているが、技術と組織の更新周期差、流暢さによる能力差の見えにくさ、運用担当者への負荷集中の因果説明は旧稿の方が豊富。名称が統合済みでも意味の保存は十分でない。E02へ再統合する。

## [E04](https://github.com/nullcontroller/Rosarium/blob/50206b1b910eb1c2a13a1abf93dfe590099e1f55/src/content/essays/ai-case-sharing-and-judgment.md) と [E04](https://github.com/nullcontroller/Rosarium/blob/50206b1b910eb1c2a13a1abf93dfe590099e1f55/src/content/essays/ai-case-sharing-and-judgment.md)
「summary: "約1時間の社内共有会の経験を起点に、成功した作業の紹介と再利用できる判断知識の共有を区別する。異なる業務へ移す際の情報・責任・品質条件と、横展開後の再評価を考える。"」[本文](https://github.com/nullcontroller/Rosarium/blob/3cf60d92ef13f0923900b72e192f9ab09e693542/src/content/essays/ai-case-sharing-and-judgment.md#L3)

「summary: "成功した作業の紹介と、他者が応用できる判断知識の共有を区別する。不具合調査を例に、選択・検証・適用条件の記録と、共有の効果の確かめ方を考える。"」[本文](https://github.com/nullcontroller/Rosarium/blob/50206b1b910eb1c2a13a1abf93dfe590099e1f55/src/content/essays/ai-case-sharing-and-judgment.md#L3)

成功手順だけでなく成立条件を共有する主張は残る一方、社内共有での反応、再利用する原則と再定義する条件、横展開後の比較が短縮されている。旧稿とX17/X18を併用して補う。

## [E28](https://github.com/nullcontroller/Rosarium/blob/09466965dd327bd52a677c0c629cad6048b348dd/src/content/essays/ai-technical-debt-and-maintenance.md) と [E35](https://github.com/nullcontroller/Rosarium/blob/990d81ae5d350f359d1728266e1df56ce7adebd9/src/content/essays/it-strategy-and-not-building.md)
「<span id="元本と利息は異なる費用である" aria-hidden="true"</span」[本文](https://github.com/nullcontroller/Rosarium/blob/09466965dd327bd52a677c0c629cad6048b348dd/src/content/essays/ai-technical-debt-and-maintenance.md#L74)

「title: "AIで作れる時代に、保守できる範囲を設計する ― 作る・使う・作らないの判断"」[本文](https://github.com/nullcontroller/Rosarium/blob/990d81ae5d350f359d1728266e1df56ce7adebd9/src/content/essays/it-strategy-and-not-building.md#L2)

採用前の維持可能範囲と、既存負債をいつ返済するかは別の問い。元本・利息、残存利用期間、変更頻度、回収可能性を比較する旧E28の技術的深度はE35だけでは代替できない。既存未公開稿の再採用を推奨する。

## [E40](https://github.com/nullcontroller/Rosarium/blob/556d69e49a7b2387d74a6f6653748eb00a68d70e/src/content/essays/software-feature-retirement.md) と [E36](https://github.com/nullcontroller/Rosarium/blob/50206b1b910eb1c2a13a1abf93dfe590099e1f55/src/content/essays/legacy-change-and-retirement.md)
「検証では、意図した仕様変更と、意図せず損なわれた機能・品質を分けます。新しい操作・出力は承認済みの変更後要求と受入条件で検証し、維持すべき処理の意味、出力、外部連携、権限、記録参照、性能等には回帰検証を行います。現行機能の完全一致だけを品質の基準にせず、変更した期待値で不都合な不具合を隠すこともしません。廃止経路の停止と、低頻度・例…」[本文](https://github.com/nullcontroller/Rosarium/blob/556d69e49a7b2387d74a6f6653748eb00a68d70e/src/content/essays/software-feature-retirement.md#L119)

「title: "レガシーシステムは、変えやすくしながら終わらせる"」[本文](https://github.com/nullcontroller/Rosarium/blob/50206b1b910eb1c2a13a1abf93dfe590099e1f55/src/content/essays/legacy-change-and-retirement.md#L2)

終了の意思決定は残るが、不要判定の証拠、データ保全、API契約、戻せないデータ変更、旧クライアントを含む回帰確認は旧E40に厚い。E36へ技術内容を統合し、独立テーマの重複は避ける。

## [E38](https://github.com/nullcontroller/Rosarium/blob/990d81ae5d350f359d1728266e1df56ce7adebd9/src/content/essays/rethink-work-before-ai.md) と [E07](https://github.com/nullcontroller/Rosarium/blob/d0d1329df1d299d44b74a551efa8fd29da4ca13c/src/content/essays/ai-investment-and-organizational-judgment.md)
「一方、決められた計算や同じ処理の繰り返し、厳密なデータ更新、トランザクション処理、権限制御、決定論的な業務ロジックは、既存ソフトウェアが得意とする領域です。曖昧な処理はAIに、確定した処理は既存ソフトウェアにという責務分離も考えられます。」[本文](https://github.com/nullcontroller/Rosarium/blob/990d81ae5d350f359d1728266e1df56ce7adebd9/src/content/essays/rethink-work-before-ai.md#L89)

「tags: [IT投資戦略, AI投資, TCO, FDE, 要求定義, 要件定義, 人材育成, 組織能力, ECRS]」[本文](https://github.com/nullcontroller/Rosarium/blob/d0d1329df1d299d44b74a551efa8fd29da4ca13c/src/content/essays/ai-investment-and-organizational-judgment.md#L14)

PR60候補にはECRS手順とTo-Beがあるが、旧E38の会議の目的・判断権限・分掌と独立統制の分析は弱い。昔の具体例を無条件復元せず、目的と統制を調べてから廃止する判断根拠を投資論考へ残す。

## [E26](https://github.com/nullcontroller/Rosarium/blob/f9321e6e006ebfd0f5aac5d30273b48b8f2e3816/src/content/essays/ai-roles-beyond-fde.md) と [E08](https://github.com/nullcontroller/Rosarium/blob/fe2d8b3630f35f75faefdbcd3885cbc28850e954/src/content/essays/ai-investment-strategy.md)
「Implementationに加え、ArchitectureとEnablementを担う」[本文](https://github.com/nullcontroller/Rosarium/blob/f9321e6e006ebfd0f5aac5d30273b48b8f2e3816/src/content/essays/ai-roles-beyond-fde.md#L249)

「summary: "企業が蓄積すべきは技術ではなく判断力である。IT投資、業務改革、組織能力を三部構成で考える専門書。"」[本文](https://github.com/nullcontroller/Rosarium/blob/fe2d8b3630f35f75faefdbcd3885cbc28850e954/src/content/essays/ai-investment-strategy.md#L3)

組織能力をどこへ蓄積するかと、AI適用にどの責任・設計・評価・教育が必要かは異なる中心主張。職種の市場予測を除き、E26を責任設計の独立論考として復活する。

## [E03](https://github.com/nullcontroller/Rosarium/blob/f9321e6e006ebfd0f5aac5d30273b48b8f2e3816/src/content/essays/ai-career-market.md) と [E26](https://github.com/nullcontroller/Rosarium/blob/f9321e6e006ebfd0f5aac5d30273b48b8f2e3816/src/content/essays/ai-roles-beyond-fde.md)
「summary: "採用される側の視点から、AIの経験年数だけでは伝わらない専門性を考察する。RAG・評価・システム統合などの役割と、設計判断や責任範囲を外部へ示す必要性を論じる。"」[本文](https://github.com/nullcontroller/Rosarium/blob/f9321e6e006ebfd0f5aac5d30273b48b8f2e3816/src/content/essays/ai-career-market.md#L2)

「summary: "AIを実際の仕事へ組み込むには、モデルの操作だけでなく、設計・実装・評価を担う専門性が必要です。FDEを起点に、Architecture・Engineering・Evaluationなどの責任が分かれていく見通しを考察します。"」[本文](https://github.com/nullcontroller/Rosarium/blob/f9321e6e006ebfd0f5aac5d30273b48b8f2e3816/src/content/essays/ai-roles-beyond-fde.md#L2)

人材の経験を何で評価するかと、導入チームの責任をどう配置するかは別。特定エージェントとの会話を市場全体へ一般化せず、担当工程・判断・責任・成果という評価基準を独立させる。

## [E34](https://github.com/nullcontroller/Rosarium/blob/e35135ff4811fa7417eb9eab0794ef2b1080dc75/src/content/essays/human-ai-collaborative-review.md) と [E41](https://github.com/nullcontroller/Rosarium/blob/7a5df7f71068b7dfa5a88b6000c75200fb0709cb/src/content/essays/trust-in-ai-generated-content.md)
「例えば、架空の計算で「入力に10%を加える」と決めたなら、100の期待値は110です。実装が8%加算で108を返しても、その108を期待値へ写したテストは通ってしまいます。」[本文](https://github.com/nullcontroller/Rosarium/blob/e35135ff4811fa7417eb9eab0794ef2b1080dc75/src/content/essays/human-ai-collaborative-review.md#L56)

「公開コンテンツの読者には、その文章を直す責任も、読み続ける義務もありません。」[本文](https://github.com/nullcontroller/Rosarium/blob/7a5df7f71068b7dfa5a88b6000c75200fb0709cb/src/content/essays/trust-in-ai-generated-content.md#L118)

成果物の妥当性をどう検証するかと、読者が公開文章をどう信頼できるかは別。前者は期待値・受入基準・誤り相関、後者は公開責任・根拠・確認負荷。統合で一つに詰め込まない。

## [E37](https://github.com/nullcontroller/Rosarium/blob/f9321e6e006ebfd0f5aac5d30273b48b8f2e3816/src/content/essays/model-competition-and-ecosystems.md) と [E07](https://github.com/nullcontroller/Rosarium/blob/d0d1329df1d299d44b74a551efa8fd29da4ca13c/src/content/essays/ai-investment-and-organizational-judgment.md)
「summary: "AIの競争を、文脈を蓄積する仕組みと構造を生成する能力という二つの観点から考察する。企業の固定分類ではなく、利用権限・評価・運用を含め、情報を価値へつなぐ条件を問う。"」[本文](https://github.com/nullcontroller/Rosarium/blob/f9321e6e006ebfd0f5aac5d30273b48b8f2e3816/src/content/essays/model-competition-and-ecosystems.md#L2)

「業務を理解する現業担当者が改革を構想し、不足する専門性を社内外の専門家とAIで補完する。その実践を支える時間、教育、評価制度、知識の継承まで経営資源の配分に含めるべきだというのが、私の立場です。」[本文](https://github.com/nullcontroller/Rosarium/blob/d0d1329df1d299d44b74a551efa8fd29da4ca13c/src/content/essays/ai-investment-and-organizational-judgment.md#L27)

市場を二分する初稿より、情報蓄積と構造生成を二軸にした訂正版が有効。権限・鮮度・フィードバックを管理する思想は知識継承へ再利用し、市場予測の単独論考は復活しない。

## 改訂履歴で確認できる意味の変化

E29の組織能力論とX17/X18の横展開論は、`3cf60d92ef13`で統合対象に含まれた後、`990d81ae5d35`の整理で具体的な分析が減っている。移動先へのリンクや統合台帳があることだけを、論証の継承証拠にしない。E28では`c10403b8e557`の返済判断が有効であり、最新稿だけで採否を決めると独自性を過小評価する。

X21/X19の「コード生成は一意の正解、設計は関数化できない」「実装には価値がない」という断定は採用しない。X21の2026年10月追記は実装支援にも価値を認めており、著者の見解の変化を最新候補へ反映すべきである。

失われた思想を補うことと、旧稿の古い事実を戻すことは分ける。レガシー保守の約7割短縮・外部委託完全廃止、顧客サポートの論文用検証規模などは、履歴にあっても最新の著者確定情報へ優先しない。

網羅のためにAI意識論、数学解説、職種予測などを新設する必要はない。削除維持と判断した記事にも有効な一節はあり、再利用先を限定して思想の散逸を防ぐ。
