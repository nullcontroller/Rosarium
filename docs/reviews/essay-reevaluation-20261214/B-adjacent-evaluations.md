# 境界領域の全文確認・個別評価

essayディレクトリ・kindだけで思想を取りこぼさないため、全履歴の197 Markdownパスから、設計・教育・運用・開発に著者の見解を含む26パスを追加して確認した。旧版の異なる本文も、既読の本文との照合で確認した。数式・設定例は設計案であり、実装実績とは扱わない。

各項目の5欄で、①問題提起②主張、③独自性④深さ、⑤根拠⑥反例条件⑦実務接続、⑧キャリア価値⑨独立性⑩時間耐性、⑪可読性と推奨を評価する。主要論考の11欄評価を置き換えるものではない。

## X00　「AIエージェントを0から作る時代」は本当に来るのか？
`src/content/architecture/agents-tools-and-workflows.md` ／ 8版取得

> summary: "自宅PCのストレージ整理を題材に、AIによる判断・ルール設計と既存ツールによる実行を分けて考える。MCPを試した経験から
>
> [本文根拠](https://github.com/nullcontroller/Rosarium/blob/2de4466445b7eea42ac45d66b14f9431e43719e5/src/content/architecture/agents-tools-and-workflows.md#L2)

|観点|評価|
|---|---|
|①② 問題・主張|既知の処理は既存ツールへ残し、動的判断をAIへ配置する。|
|③④ 独自性・深さ|HDD整理と同期方式の選択は本人の判断が見える。エージェント市場全体の競争構造は観測根拠が弱い。|
|⑤⑥⑦ 根拠・条件・実務|実例と一般化を分ける。AIには実行できないという能力上限へ変えない。|
|⑧⑨⑩ 価値・独立性・時間耐性|責務設計として価値がある。製品予測の独立論考は時間耐性が低い。|
|⑪ 可読性・推奨|E26の責務設計へ統合し独立削除維持。実例は一箇所に置く。|

## X01　AI時代において「レビューできる人」が価値を持つ理由
`src/content/evaluation-hitl/human-review-capability.md` ／ 9版取得

> 責任
>
> [本文根拠](https://github.com/nullcontroller/Rosarium/blob/f9321e6e006ebfd0f5aac5d30273b48b8f2e3816/src/content/evaluation-hitl/human-review-capability.md#L2)

|観点|評価|
|---|---|
|①② 問題・主張|レビューする人の能力を委任の条件にする。|
|③④ 独自性・深さ|責任と知識の接続は有用だが、AIが責任主体でないことから全出力の人手レビュー必須は導けない。|
|⑤⑥⑦ 根拠・条件・実務|法的・組織的責任の断定は条件と出典が不足。リスク別の検証へ修正が必要。|
|⑧⑨⑩ 価値・独立性・時間耐性|品質保証・育成に接続。独立記事よりE34と投資論考の論証を補完する。|
|⑪ 可読性・推奨|E34へ統合し独立削除維持。|

## X02　『生成AIを業務へ組み込む設計原則 ― AI・人間・既存システムの責任をどう分けるか』
`src/content/foundations/ai-business-design.md` ／ 19版取得

> 責任
>
> [本文根拠](https://github.com/nullcontroller/Rosarium/blob/3cf60d92ef13f0923900b72e192f9ab09e693542/src/content/foundations/ai-business-design.md#L2)

|観点|評価|
|---|---|
|①② 問題・主張|AI・人間・既存システムを業務として接続する。|
|③④ 独自性・深さ|章別の責務・効果・情報・委任・判断の展開は有効。表紙だけでは論証はない。|
|⑤⑥⑦ 根拠・条件・実務|実務経験を下位章へ割り当てる構成。一般理論の網羅を目的にするとキャリア資産が薄くなる。|
|⑧⑨⑩ 価値・独立性・時間耐性|Book復活より各主張を独立論考と事例で保持する方が役割が明確。|
|⑪ 可読性・推奨|独立Book削除維持。章の固有内容は失わせない。|

## X03　03. AIに聞くことと、AIに仕事を任せることは違う
`src/content/foundations/ai-business-design/asking-versus-delegating.md` ／ 13版取得

> 一般知識
>
> [本文根拠](https://github.com/nullcontroller/Rosarium/blob/3cf60d92ef13f0923900b72e192f9ab09e693542/src/content/foundations/ai-business-design/asking-versus-delegating.md#L43)

|観点|評価|
|---|---|
|①② 問題・主張|一般知識への質問と、組織固有の情報を必要とする委任を分ける。|
|③④ 独自性・深さ|資格学習と実務の差から情報到達経路を考える点がよい。学習の成功を業務品質の根拠にしない。|
|⑤⑥⑦ 根拠・条件・実務|資料に存在することと実行時に取得できることを区別。未記録の条件はRAGだけで解決しない。|
|⑧⑨⑩ 価値・独立性・時間耐性|要求・情報設計の能力を示す。学習ツール解説としての独立性は低い。|
|⑪ 可読性・推奨|E26・投資論考の知識継承へ統合、独立削除維持。|

## X04　01. AIに仕事を任せても、責任は消えない
`src/content/foundations/ai-business-design/delegation-and-responsibility.md` ／ 14版取得

> summary: "AIへ作業を移しても残る、判断・承認・例外処理・監査・最終責任を整理する。AI・人間・既存システムを一つの系として、責任
>
> [本文根拠](https://github.com/nullcontroller/Rosarium/blob/3cf60d92ef13f0923900b72e192f9ab09e693542/src/content/foundations/ai-business-design/delegation-and-responsibility.md#L2)

|観点|評価|
|---|---|
|①② 問題・主張|作業委任後も判断・承認・訂正の責任を継続させる。|
|③④ 独自性・深さ|責任者を置くだけでなく、情報・時間・差戻し権限を確保する設計が重要。|
|⑤⑥⑦ 根拠・条件・実務|候補生成から実行までの境界は有用。全工程の人手承認という固定原則にしない。|
|⑧⑨⑩ 価値・独立性・時間耐性|アーキテクトの責任設計として高価値。E26/E34と独立主張が重なる。|
|⑪ 可読性・推奨|責任配置はE26、検証強度はE34へ統合。独立削除維持。|

## X05　04. AIに任せない条件を、先に決める
`src/content/foundations/ai-business-design/explainable-delegation.md` ／ 12版取得

> summary: AI出力を業務で採用する人間が、採用理由と誤りへの対応を説明できる範囲に委任を限定する。説明できない場合の役割縮小、停止・
>
> [本文根拠](https://github.com/nullcontroller/Rosarium/blob/3cf60d92ef13f0923900b72e192f9ab09e693542/src/content/foundations/ai-business-design/explainable-delegation.md#L2)

|観点|評価|
|---|---|
|①② 問題・主張|採用理由を説明できず訂正できない処理を無制限に委任しない。|
|③④ 独自性・深さ|説明責任と結果対応責任を分ける。説明可能性を内部機構の完全解明と混同しない。|
|⑤⑥⑦ 根拠・条件・実務|責任者が形式承認しかできない場合の条件分析は深い。題名の全面禁止は範囲が広すぎる。|
|⑧⑨⑩ 価値・独立性・時間耐性|品質保証へ接続。原則の時間耐性は高いが絶対的な見出しは改訂対象。|
|⑪ 可読性・推奨|E34の受入条件へ統合、独立削除維持。|

## X06　05. AI時代、人間には「判断する力」が求められる
`src/content/foundations/ai-business-design/human-judgment-capability.md` ／ 11版取得

> 時間
>
> [本文根拠](https://github.com/nullcontroller/Rosarium/blob/3cf60d92ef13f0923900b72e192f9ab09e693542/src/content/foundations/ai-business-design/human-judgment-capability.md#L313)

|観点|評価|
|---|---|
|①② 問題・主張|AIへ定型を移しても、人間の残存判断を支える能力・時間が要る。|
|③④ 独自性・深さ|処理件数減と一件当たり難度増を分ける。必ず人間が上流へ移るとの予測は飛躍。|
|⑤⑥⑦ 根拠・条件・実務|知識・情報・時間・権限の具体化はよい。人材育成効果は未実証。|
|⑧⑨⑩ 価値・独立性・時間耐性|組織能力と育成の思想へ接続。未来の能力分担を固定しない。|
|⑪ 可読性・推奨|E02・投資論考へ統合、独立削除維持。|

## X07　AIは自動化できる。しかし、その出力を確定値として扱ってはいけない
`src/content/foundations/generation-and-acceptance.md` ／ 11版取得

> 候補
>
> [本文根拠](https://github.com/nullcontroller/Rosarium/blob/f9321e6e006ebfd0f5aac5d30273b48b8f2e3816/src/content/foundations/generation-and-acceptance.md#L2)

|観点|評価|
|---|---|
|①② 問題・主張|AIの候補生成と、業務の確定状態を分ける。|
|③④ 独自性・深さ|質問表の自動入力で候補が確定値と混在した本人の経験が根拠になる。|
|⑤⑥⑦ 根拠・条件・実務|候補状態・由来・採用判断は具体的。全AI出力を毎回手動承認する主張へ広げない。|
|⑧⑨⑩ 価値・独立性・時間耐性|責任設計と品質保証を裏付ける。E06にも同じ経験がある。|
|⑪ 可読性・推奨|E34に一つの実例として統合、独立削除維持。|

## X08　LLMを確率モデルとして設計するという立場
`src/content/foundations/llm-as-probabilistic-model.md` ／ 13版取得

> 確率
>
> [本文根拠](https://github.com/nullcontroller/Rosarium/blob/f47fabfb566f2d8db903d58a01aee70e513c1de1/src/content/foundations/llm-as-probabilistic-model.md#L3)

|観点|評価|
|---|---|
|①② 問題・主張|確率的生成を前提に入力・受理・実行を分離する。|
|③④ 独自性・深さ|技術の整理が中心で、著者固有の問いは弱い。旧版f247は自己回帰式から言えないことを明確化しており最新版より精密。|
|⑤⑥⑦ 根拠・条件・実務|確率式から意味理解や真偽・安全性は証明できない。説明用モデルを実証式にしない。|
|⑧⑨⑩ 価値・独立性・時間耐性|基礎資料の価値と思想論考の価値を分ける。独立復活の優先度は低い。|
|⑪ 可読性・推奨|削除維持。E34の制約説明へ必要な範囲だけ再利用。|

## X09　"コンテキストに基づくAIと調査経路の選択"
`src/content/knowledge-context/context-before-model-performance.md` ／ 13版取得

> 情報を取得できることと
>
> [本文根拠](https://github.com/nullcontroller/Rosarium/blob/3cf60d92ef13f0923900b72e192f9ab09e693542/src/content/knowledge-context/context-before-model-performance.md#L247)

|観点|評価|
|---|---|
|①② 問題・主張|モデル順位より、問いに必要な情報へのアクセスと検証可能性で調査経路を選ぶ。|
|③④ 独自性・深さ|アンインストール設定調査で、人・コード・文書・実機を問い別に選ぶ発展は独自性が高い。|
|⑤⑥⑦ 根拠・条件・実務|一般的なM365役割を保守事例の過去背景確認という実績へ転用しない。公開状態と権限も要確認。|
|⑧⑨⑩ 価値・独立性・時間耐性|構造分析の能力と接続し、製品更新にも耐える。E26の情報責務設計に固有価値を残す。|
|⑪ 可読性・推奨|E26へ統合、独立削除維持。章としての情報量は保持する。|

## X10　"単一の正本から設計する人向け資料とAI向け資料"
`src/content/knowledge-context/human-and-ai-documentation.md` ／ 15版取得

> 正本は一つ
>
> [本文根拠](https://github.com/nullcontroller/Rosarium/blob/c86afe9d7e76447e7e379b2fb85241571dbb68d8/src/content/knowledge-context/human-and-ai-documentation.md#L2)

|観点|評価|
|---|---|
|①② 問題・主張|正本は一つに保ち、人向け表示とAIの検索構造を分離する。|
|③④ 独自性・深さ|人は文脈を扱いAIは扱えないという旧い二分を訂正し、版・根拠・例外を構造化する。|
|⑤⑥⑦ 根拠・条件・実務|三層モデルは具体的だが損失式は未較正の設計モデル。実装済み機能とは区別する。|
|⑧⑨⑩ 価値・独立性・時間耐性|情報アーキテクチャとして深い。一般教材復活より既存DXの設計根拠に残す。|
|⑪ 可読性・推奨|投資論考の知識継承と顧客サポート既存章の根拠候補。独立削除維持。|

## X11　Instruction・Knowledge・Evidenceの責務分離
`src/content/knowledge-context/instruction-knowledge-evidence.md` ／ 12版取得

> 役割ごと
>
> [本文根拠](https://github.com/nullcontroller/Rosarium/blob/66073b7037c42df37c8d4ce6eb3c91444066661d/src/content/knowledge-context/instruction-knowledge-evidence.md#L31)

|観点|評価|
|---|---|
|①② 問題・主張|指示・継続的前提・今回取得した根拠を役割で分離する。|
|③④ 独自性・深さ|保存場所でなく障害原因と更新責任を分ける点が重要。|
|⑤⑥⑦ 根拠・条件・実務|検索候補は真実ではない。数式は内部モデルの実証ではない。|
|⑧⑨⑩ 価値・独立性・時間耐性|原因切分けというアーキテクト能力へ接続。技術資料としては有用だが独立論考性は低い。|
|⑪ 可読性・推奨|E26の設計詳細の根拠として再利用、独立削除維持。|

## X12　"AIを業務へ定着させる ― 役割・教育・評価を一つの運用にする"
`src/content/practices/adoption-governance.md` ／ 17版取得

> 教育
>
> [本文根拠](https://github.com/nullcontroller/Rosarium/blob/66073b7037c42df37c8d4ce6eb3c91444066661d/src/content/practices/adoption-governance.md#L2)

|観点|評価|
|---|---|
|①② 問題・主張|定着を、教育と運用評価から継続・縮小・終了を判断する循環として設計する。|
|③④ 独自性・深さ|誤り・保留を教材へ戻す具体性はあるが、ガイドの項目列挙が中心。|
|⑤⑥⑦ 根拠・条件・実務|教育の実施・改善効果を確認した事実とは分ける。原則と実践の更新頻度を分ける。|
|⑧⑨⑩ 価値・独立性・時間耐性|組織能力の持続という思想を補完。独立記事ではE02と投資論考に重なる。|
|⑪ 可読性・推奨|E02へ原因と学習循環を統合、独立削除維持。|

## X13　AIは使われている。でも使いこなされていない
`src/content/practices/ai-adoption-and-effective-use.md` ／ 20版取得

> 使いこなすとは
>
> [本文根拠](https://github.com/nullcontroller/Rosarium/blob/f9321e6e006ebfd0f5aac5d30273b48b8f2e3816/src/content/practices/ai-adoption-and-effective-use.md#L2)

|観点|評価|
|---|---|
|①② 問題・主張|AI利用量と、業務を管理して改善できる能力を区別する。|
|③④ 独自性・深さ|旧稿の学生は効率・企業は責任という属性二分を後版で用途・影響へ修正した点が重要。|
|⑤⑥⑦ 根拠・条件・実務|企業の制限理由を全社一般化しない。品質・責任と効率は両立する要求。|
|⑧⑨⑩ 価値・独立性・時間耐性|E29/E02と同じ中心問題。独立再公開では主張が重複する。|
|⑪ 可読性・推奨|E02へ統合、独立削除維持。旧属性一般化は採用しない。|

## X14　生成AI教育はなぜ難しいのか ― 変わらない原則と変わり続ける実践を分けて設計する
`src/content/practices/ai-education-principles.md` ／ 13版取得

> 二つの
>
> [本文根拠](https://github.com/nullcontroller/Rosarium/blob/f9321e6e006ebfd0f5aac5d30273b48b8f2e3816/src/content/practices/ai-education-principles.md#L69)

|観点|評価|
|---|---|
|①② 問題・主張|教育を不変寄りの原則と変わる実践へ分け、業務評価から更新する。|
|③④ 独自性・深さ|質問表・仕様書作成の確認負荷へ接続する。教育の二層は有用だが単独の実証はない。|
|⑤⑥⑦ 根拠・条件・実務|最後は人が確認という形式論への反論は具体的。教育の普遍的成功条件とは断定しない。|
|⑧⑨⑩ 価値・独立性・時間耐性|投資論考の育成制度とE02の組織能力へ接続。単独では教育手引きと重複。|
|⑪ 可読性・推奨|X12/X16と統合しE02へ、独立削除維持。|

## X15　"AIで速く作れても、仕事は速く終わらない"
`src/content/practices/ai-generation-and-work-completion.md` ／ 1版取得

> レビューで十分に説明できず
>
> [本文根拠](https://github.com/nullcontroller/Rosarium/blob/d58c2bf743c4919eda8a9002d8b0dd2897ebbee4/src/content/practices/ai-generation-and-work-completion.md#L21)

|観点|評価|
|---|---|
|①② 問題・主張|生成速度と、理解・レビュー・合意までの業務完了時間を分ける。|
|③④ 独自性・深さ|本人のMarkdownレビュー失敗が独自性。X15とE44は同じ本文系列で別作品にしない。|
|⑤⑥⑦ 根拠・条件・実務|60分対100分は仮例。総工数と待ち時間を含む経過時間も区別されている。|
|⑧⑨⑩ 価値・独立性・時間耐性|設計と説明の能力を評価できる高価値の実務接続。E44として維持する。|
|⑪ 可読性・推奨|E44へ集約。X15の独立掲載は削除維持。|

## X16　"AI教育を原則と実践に分ける"
`src/content/practices/education-and-capability.md` ／ 18版取得

> 判断能力
>
> [本文根拠](https://github.com/nullcontroller/Rosarium/blob/66073b7037c42df37c8d4ce6eb3c91444066661d/src/content/practices/education-and-capability.md#L62)

|観点|評価|
|---|---|
|①② 問題・主張|AI教育の到達目標を、採否・保留・差戻しの理由を説明できることへ置く。|
|③④ 独自性・深さ|根拠不足や矛盾を練習へ含める提案に具体性。X12へ既に大部分が統合されている。|
|⑤⑥⑦ 根拠・条件・実務|提案と確認済み教育成果は別。学習効果の因果実証はない。|
|⑧⑨⑩ 価値・独立性・時間耐性|育成と判断継承に適合。独立性はX14と低い。|
|⑪ 可読性・推奨|E02/投資論考へ内容保持、独立削除維持。|

## X17　全員の業務が違うのに、AI活用事例をそのまま横展開できるのか
`src/content/practices/transferring-ai-practices.md` ／ 17版取得

> 1時間ほど
>
> [本文根拠](https://github.com/nullcontroller/Rosarium/blob/f9321e6e006ebfd0f5aac5d30273b48b8f2e3816/src/content/practices/transferring-ai-practices.md#L70)

|観点|評価|
|---|---|
|①② 問題・主張|成功事例の形ではなく、成立条件を分解して横展開する。|
|③④ 独自性・深さ|約1時間の社内共有と質問の反応から原理の教え方を考える。比喩反復は多い。|
|⑤⑥⑦ 根拠・条件・実務|参加者全体の能力向上や横展開成果は測定していない。目的・情報・公開範囲が変われば再検証する。|
|⑧⑨⑩ 価値・独立性・時間耐性|著者のEnablement志向を示す。E04と同一論考として扱う。|
|⑪ 可読性・推奨|E04へ統合、独立削除維持。|

## X18　"AI活用を別の業務へ横展開する"
`src/content/practices/transferring-practices.md` ／ 12版取得

> 再利用
>
> [本文根拠](https://github.com/nullcontroller/Rosarium/blob/b173fadd13cd1809f80f6adb7809625a966c14af/src/content/practices/transferring-practices.md#L25)

|観点|評価|
|---|---|
|①② 問題・主張|再利用する原則と、再定義すべき業務条件を分けて小さく再検証する。|
|③④ 独自性・深さ|判断構造の共有を手順へ具体化。X17/E04に対する補助資料。|
|⑤⑥⑦ 根拠・条件・実務|展開後比較は推奨手順で、実施済み横展開実績ではない。|
|⑧⑨⑩ 価値・独立性・時間耐性|E04の論証を深めるが、手順を独立作品として数えない。|
|⑪ 可読性・推奨|E04へ統合、独立削除維持。|

## X19　設計支援AIは消えない。コード生成の次に残る領域
`src/content/software-engineering/ai-design-assistance.md` ／ 9版取得

> 設計支援AIは消えない
>
> [本文根拠](https://github.com/nullcontroller/Rosarium/blob/6e02ea1647d37cbbce25163d30130ecd18c5bc23/src/content/software-engineering/ai-design-assistance.md#L5)

|観点|評価|
|---|---|
|①② 問題・主張|コード生成より設計支援が残ると予測する。|
|③④ 独自性・深さ|設計を意思決定と捉える点はよいが、コードは一意の正解・設計は関数で定義不能との二分が根拠にならない。|
|⑤⑥⑦ 根拠・条件・実務|コードの仕様にも曖昧さと多解があり、テストの存在は正解の完全性を保証しない。将来の自動化限界の断定は未証明。|
|⑧⑨⑩ 価値・独立性・時間耐性|設計志向は伝わるが過度な一般化で信頼性を損なう。独立掲載を勧めない。|
|⑪ 可読性・推奨|削除維持。選択肢比較と設計判断の部分のみE26/E34に再利用。|

## X20　私が考えるAI駆動開発 ― AI・人間・成果物をどうつなぐか
`src/content/software-engineering/ai-driven-development.md` ／ 13版取得

> 成果物が工程間の境界
>
> [本文根拠](https://github.com/nullcontroller/Rosarium/blob/f9321e6e006ebfd0f5aac5d30273b48b8f2e3816/src/content/software-engineering/ai-driven-development.md#L136)

|観点|評価|
|---|---|
|①② 問題・主張|AI・人間・成果物を一つの開発工程として接続する。|
|③④ 独自性・深さ|三つのAIの実務分担と成果物境界は本人の経験。製品担当の固定化は避ける。|
|⑤⑥⑦ 根拠・条件・実務|全中間成果物を事前に人が確定したという一律の説明は、承認済み保守第5/7章のリスク別確認と照合が必要。|
|⑧⑨⑩ 価値・独立性・時間耐性|工程設計を示す価値は高い。保守BookとE26/E34で代替可能。|
|⑪ 可読性・推奨|独立削除維持。実務工程の正本は保守Book、設計原則はE26へ。|

## X21　コード生成AIはなぜ業務を変えないのか — 設計支援として使うべき理由
`src/content/software-engineering/code-generation-and-work-design.md` ／ 15版取得

> 実装支援にも価値
>
> [本文根拠](https://github.com/nullcontroller/Rosarium/blob/f47fabfb566f2d8db903d58a01aee70e513c1de1/src/content/software-engineering/code-generation-and-work-design.md#L383)

|観点|評価|
|---|---|
|①② 問題・主張|生成量ではなく設計理解と仕事全体の価値を評価する。|
|③④ 独自性・深さ|初稿はコードに価値がないと断定、10月追記で実装支援にも価値を認めた。改訂による立場の変化を尊重する。|
|⑤⑥⑦ 根拠・条件・実務|コード生成は一意の関数問題という一般化と、創造対変換の二分は弱い。追記後の均衡した見解を優先。|
|⑧⑨⑩ 価値・独立性・時間耐性|保守・設計の専門性と接続。独立復活より現行E35の全期間評価へ。|
|⑪ 可読性・推奨|削除維持。初稿の実装否定を復活させない。|

## X22　コード生成を使うべき場所
`src/content/software-engineering/code-generation-boundaries.md` ／ 12版取得

> 完了条件を定義できるか
>
> [本文根拠](https://github.com/nullcontroller/Rosarium/blob/96e44f7ffa33a9e20da0479301a08d4ed742b5df/src/content/software-engineering/code-generation-boundaries.md#L53)

|観点|評価|
|---|---|
|①② 問題・主張|生成可能性でなく、検証・影響制御・復旧と期待効用で委任範囲を決める。|
|③④ 独自性・深さ|権限を生成・編集・取込み・公開に分ける実務的構造は有効。|
|⑤⑥⑦ 根拠・条件・実務|研究の対象条件を分けて比較する点はよいが、期待効用式とスコアは観測値なしに計算できない。|
|⑧⑨⑩ 価値・独立性・時間耐性|要求と品質条件の設計能力へ接続。一般ガイドを独立復活する必要は低い。|
|⑪ 可読性・推奨|E26に委任判断、E34に評価を統合、独立削除維持。|

## X23　AIを開発工程に組み込む
`src/content/software-engineering/development-workflow.md` ／ 15版取得

> 停止条件
>
> [本文根拠](https://github.com/nullcontroller/Rosarium/blob/c86afe9d7e76447e7e379b2fb85241571dbb68d8/src/content/software-engineering/development-workflow.md#L2)

|観点|評価|
|---|---|
|①② 問題・主張|成果物の由来・状態・受入条件で工程を接続する。|
|③④ 独自性・深さ|誤り相関、テスト期待値、自然言語でない権限制御、AI停止時の代替経路を具体化。|
|⑤⑥⑦ 根拠・条件・実務|状態機械や費用式は設計仮説であり性能保証ではない。低リスク自動処理を含む点はX01より妥当。|
|⑧⑨⑩ 価値・独立性・時間耐性|アーキテクチャと品質保証に高価値。E26とE34の詳細として保持する。|
|⑪ 可読性・推奨|独立削除維持。ガイド本文を単純に捨てず工程の根拠を選択保持。|

## X24　"AIがコードを読めても、違和感に気づくには技術力がいる"
`src/content/software-engineering/engineering-judgment-in-ai-code-review.md` ／ 9版取得

> リソースの所有権
>
> [本文根拠](https://github.com/nullcontroller/Rosarium/blob/1d2e3f1b0080dd622f68432ed56aa2e94af80933/src/content/software-engineering/engineering-judgment-in-ai-code-review.md#L46)

|観点|評価|
|---|---|
|①② 問題・主張|AIの候補探索と、依存関係の知識に基づく仮説検証を結ぶ。|
|③④ 独自性・深さ|終了処理の違和感を所有権・寿命・API契約の問いに変える本人の経験が強い。|
|⑤⑥⑦ 根拠・条件・実務|旧詳細版には仮のコードと一般手順がある。逆順なら安全・順序違反ならリークという断定を避けている。|
|⑧⑨⑩ 価値・独立性・時間耐性|技術的な判断能力として高い。既存障害調査Bookに集約済みで独立復活は重複。|
|⑪ 可読性・推奨|削除維持。ただし固有の推論過程がBookで残ることを制作時に確認する。|

## X25　複数AIの役割分担と工程設計
`src/content/software-engineering/multi-ai-orchestration.md` ／ 15版取得

> 単一AI構成
>
> [本文根拠](https://github.com/nullcontroller/Rosarium/blob/c86afe9d7e76447e7e379b2fb85241571dbb68d8/src/content/software-engineering/multi-ai-orchestration.md#L57)

|観点|評価|
|---|---|
|①② 問題・主張|AI数ではなく、情報・権限・出力・検証責務を分けて再接続する。|
|③④ 独自性・深さ|役割分担と独立検証、既知の制御と動的判断、仮説と正本を分ける分析が深い。|
|⑤⑥⑦ 根拠・条件・実務|多数決は独立同分布の仮定付き。実効数は精度式ではない。配置式では必要権限を満たす条件と最小権限の関係を整理する必要。|
|⑧⑨⑩ 価値・独立性・時間耐性|アーキテクトの思想を具体化する。FDE責任論考の設計詳細として有力。|
|⑪ 可読性・推奨|E26へ統合、独立削除維持。複数AI構築実績に変えない。|
