---
title: "AI導入の前に、廃止できる業務を探せ"
summary: "自動連携後も残る転記・照合を、IPOとAs-Is／To-Beで分析する架空事例。ECRSを適用し、業務目的・内部統制・後工程への影響から、廃止とAI活用を選び分ける。"
layer: publication
publication_format: essay
kind: essay
section: essays
status: published
primaryCategory: business-transformation
secondaryCategories: [value-design, selection-retirement]
featuredInCategory: true
published_at: "2026-10-03"
updated_at: "2026-10-03"
last_updated: "2026-12-09"
entry_points: ["ai", "dx"]
tags: ["業務設計", "ECRS", "ai適用判断"]
update_type: revised
source:
  type: repository
  url: https://github.com/nullcontroller/Rosarium/blob/master/src/content/essays/rethink-work-before-ai.md
---

システムが新しくなっても、仕事の進め方まで変わるとは限りません。以前は連携できず、人がデータを転記し、照合していた。その後、自動連携が実現しても、昔の手順が残っていることがあります。

この仕事をAIで速くするべきでしょうか。それとも、仕事そのものを見直すべきでしょうか。私は、まず「何を守るための手順なのか」を確かめたいと思います。

以下は、企業の業務を考えるための架空の事例です。著者の勤務先や実務経験、実測した成果を示すものではありません。



## システムが変わっても、仕事は残る

ある企業では、システムAの取引データを担当者が取り出し、システムBへ転記していました。入力間違いを見つけるため、元データとの照合も行っています。刷新後は自動連携されるようになりましたが、一部の再入力と全件照合が手順として残り、AIで代行する案が出ました。

ここでの業務要求を「必要な情報を、正しく、必要な時点までに後工程へ渡せること」と置きます。「転記を続けること」は、その要求を満たすために以前選んだ手段です。目的と手段を分けないままAI化すると、制約が消えた後の手段まで維持してしまいます。

まず、IPO（Input・Process・Output）で仕事を分解します。[Open Universityの教材](https://www.open.edu/openlearn/money-business/business-strategy-studies/introduction-operations-management/content-section-2)でも、入力を処理し、出力へつなげる関係で業務を捉えています。今回は成果物の利用者も確認します。

| 見る対象 | この事例で調べること |
| --- | --- |
| 入力 | Aの確定データ、連携結果、訂正情報。どの版・時点を正とするか。 |
| 処理 | 再入力、照合、差異調査。値を写す仕事と、異常を判断する仕事を分ける。 |
| 出力と利用者 | Bの業務データと確認記録。後工程が何の判断や統制に使うか。 |

例えば、連携済みの値を別の台帳へ写しても誰も使わないなら、その再入力は廃止候補です。一方、照合記録を後工程が承認の根拠にしているなら、入力が自動になっただけでは記録の役割はなくなりません。実際のデータ経路、利用者、確認記録を突き合わせます。

<span id="成果物から業務の存在理由をたどる" aria-hidden="true"></span>
<span id="月次報告をなくす前に何を調べるか" aria-hidden="true"></span>
<span id="ai化する前に業務そのものを疑う" aria-hidden="true"></span>
<span id="同じ成果条件で四つの案を比べる" aria-hidden="true"></span>
<span id="残す業務は結合再配置簡素化する" aria-hidden="true"></span>
<span id="その後で何を自動化するかを考える" aria-hidden="true"></span>
<span id="aiが向いている仕事既存ソフトウェアが向いている仕事" aria-hidden="true"></span>
<span id="廃止が後工程への押し付けになっていないか" aria-hidden="true"></span>
<span id="その報告書は何のためにあるのか" aria-hidden="true"></span>

## AIで効率化する前に、存在理由を問う

現在の手順を速くする前に、業務目的から流れを組み直す。これが、BPR（Business Process Reengineering：業務改革）の視点です。[GAOの業務改革ガイド](https://www.gao.gov/assets/aimd-10.1.15.pdf)も、顧客の必要性や目標に立ち戻り、プロセスとリスクを評価します。米国連邦機関向けの手順を、企業の決裁規則として転用するものではありません。

この事例では、連携がなかった過去と、手順が残る現在を分けます。そのうえで、現在の事実であるAs-Isと、実現したいTo-Beを比較します。

<figure class="diagram diagram-static editorial-figure">
<div class="editorial-wide">
<a class="diagram-light" href="/diagrams/ai-design-essays/integration-and-residual-work-wide-light.svg" aria-label="過去・現在・再設計案の業務フローを拡大表示"><img class="diagram-light" src="/diagrams/ai-design-essays/integration-and-residual-work-wide-light.svg" width="680" height="542" alt="架空の業務フロー。過去の手作業、現在の自動連携と残存手順、不要な作業を除いた再設計案を比較する。再設計案でも正常データの受渡しと異常の確認・是正を分け、必要な統制を維持する。" loading="lazy" decoding="async" /></a>
<a class="diagram-dark" href="/diagrams/ai-design-essays/integration-and-residual-work-wide-dark.svg" aria-label="過去・現在・再設計案の業務フローを拡大表示"><img class="diagram-dark" src="/diagrams/ai-design-essays/integration-and-residual-work-wide-dark.svg" width="680" height="542" alt="架空の業務フロー。過去の手作業、現在の自動連携と残存手順、不要な作業を除いた再設計案を比較する。再設計案でも正常データの受渡しと異常の確認・是正を分け、必要な統制を維持する。" loading="lazy" decoding="async" /></a>
</div>
<div class="editorial-narrow">
<a class="diagram-light" href="/diagrams/ai-design-essays/integration-and-residual-work-narrow-light.svg" aria-label="過去・現在・再設計案の業務フローを拡大表示"><img class="diagram-light" src="/diagrams/ai-design-essays/integration-and-residual-work-narrow-light.svg" width="280" height="978" alt="架空の業務フロー。過去の手作業、現在の自動連携と残存手順、不要な作業を除いた再設計案を比較する。再設計案でも正常データの受渡しと異常の確認・是正を分け、必要な統制を維持する。" loading="lazy" decoding="async" /></a>
<a class="diagram-dark" href="/diagrams/ai-design-essays/integration-and-residual-work-narrow-dark.svg" aria-label="過去・現在・再設計案の業務フローを拡大表示"><img class="diagram-dark" src="/diagrams/ai-design-essays/integration-and-residual-work-narrow-dark.svg" width="280" height="978" alt="架空の業務フロー。過去の手作業、現在の自動連携と残存手順、不要な作業を除いた再設計案を比較する。再設計案でも正常データの受渡しと異常の確認・是正を分け、必要な統制を維持する。" loading="lazy" decoding="async" /></a>
</div>
</figure>

将来案では、不要と確認できた再入力をやめ、必要な情報を自動連携します。ただ、自動連携が動いているから、すべての照合をやめられるわけではありません。通信の成功だけでは、欠損、重複、締め時点のずれ、誤った業務条件を検出できない場合があります。

内部統制として何の誤りを防ぎ、何を検知する必要があるのかを先に決めます。既存システムの検知範囲、記録、担当者への通知、未解決時の停止・引継ぎを確認し、手作業の統制を代替できるか判断します。独立した照合や職務分離が必要なら、その条件を満たすまで残します。As-Isの作業を消すだけでは、To-Beの正しさは説明できません。

<span id="ecrsで残す仕事を見極める" aria-hidden="true"></span>
<span id="eliminate--まず消せないか" aria-hidden="true"></span>
<span id="eliminateを先に問うが先に実行はしない" aria-hidden="true"></span>
<span id="combine--まとめられないか" aria-hidden="true"></span>
<span id="rearrange--業務の順序や責任を変えられないか" aria-hidden="true"></span>
<span id="simplify--aiを使う前に単純化できないか" aria-hidden="true"></span>
<span id="改善の主体と廃止を決める権限を分ける" aria-hidden="true"></span>
<span id="aiより先にecrsで考える" aria-hidden="true"></span>
<span id="やめる前に困る人と残す責任を確かめる" aria-hidden="true"></span>

## ECRSで、不要な業務を見直す

ECRSは、排除・結合・再配置・簡素化の観点です。[愛媛県のBPR仕様書](https://www.pref.ehime.jp/uploaded/attachment/173905.pdf)にも、この四つの意味が示されています。ここでは次のように事例へ適用します。県の施策の成果や目標値を、この架空例の効果として使うものではありません。

- **Eliminate（排除）**：自動連携と役割が重なり、利用先も保存義務もない再入力を廃止する。
- **Combine（結合）**：同じ差異を二つの部門が調べているなら、調査窓口と記録をまとめる。ただし、独立した確認が必要な統制は統合しない。
- **Rearrange（再配置）**：全件を後から見る方式から、連携時の異常検知と担当者の確認へ変える案を比較する。対象の変化も伴うので、検知漏れを検証する。
- **Simplify（簡素化）**：例外受付の項目と経路を整理し、判断に不要な記入や重複入力を減らす。

最初に排除を問うことと、確認せず最初に消すことは違います。同じ業務目的に対し、選択肢の得失も比べます。

| 選択肢 | 得られることと、判断が変わる条件 |
| --- | --- |
| 従来手順を維持 | 統制や障害時の代替が未確認なら暫定的に残す。ただし重複負担も続く。 |
| 従来手順をAIで効率化 | 手順に必要性があるなら候補。入力準備、誤りの確認、情報管理の負担を含める。 |
| 不要な作業を廃止 | 重複の発生源を除ける。ただし利用先・統制・後工程への影響を先に確かめる。 |
| 必要な確認を既存システムで実現 | 条件が明確なら再利用を検討する。例外、監視、復旧の責任は残る。 |
| 非定型の残務をAIで支援 | 差異の説明整理などが候補。重要な例外の採否まで自動委任しない。 |

この事例での設計案は、不要な再入力を廃止し、定型照合を既存機能へ移し、人が必要な例外を判断する組合せです。AIは、その後に残る非定型情報の整理へ適用できるか試します。必要な検知を既存機能で実現できないなら、手動確認を残す案に戻ります。

<span id="aiはdxの一部でしかない" aria-hidden="true"></span>
<span id="it戦略とは技術を増やすことではなく選択すること" aria-hidden="true"></span>
<span id="解放した資源の使い道まで決める" aria-hidden="true"></span>
<span id="何でもai化しない" aria-hidden="true"></span>
<span id="効率化できる仕事と残すべき仕事は違う" aria-hidden="true"></span>

## 必要な仕事に、経営資源を振り向ける

現業担当者は改善案をつくる主体ですが、廃止権限をすべて持つとは限りません。業務責任者とシステム責任者が、利用先、統制、データ、復旧への影響を確認し、権限者が廃止と資源配分を決めます。部門内の軽微な変更と全社の統制変更では、必要な決裁の深さも異なります。

切替前後では、処理の正確さ、差異の見逃し、例外の滞留、後工程の補正、待ち時間を同じ範囲で確かめます。ただ、この架空例で作業時間も照合件数も記録されず、手戻り・例外の記録が乏しく、担当者ごとに方法も違うなら、比較の出発点から調べる必要があります。

一定期間、担当者の作業を観察し、ヒアリングを処理件数や業務記録、後工程での補正と照合します。一部の作業時間を測るなら、通常処理と例外、担当者の違いを含むサンプルかを確かめます。観察した時間は実測、そこから全体へ広げた時間は推定、担当者の負担感は定性的評価として分けます。過去の正確な基準値がなければ、精密な改善率は算出できません。

調査の精度を上げること自体は目的にしません。業務の重要性、廃止リスク、調査費用、期待する改善効果に応じ、判断に必要な情報の水準を決めます。定量比較が難しくても、不要な再入力が撤去された、処理経路が減った、例外対応の責任が明確になったことは確認できます。ただし、構造の簡素化だけで工数削減や品質向上まで実現したとは言えません。必要な統制を保てる根拠が足りなければ、対象を絞って観察を続け、廃止を保留します。

転記が減っても、後工程の確認が増えれば負担の移転です。障害時の対応も試し、異常を扱えなければ対象を縮小します。

解放された時間は、そのまま人件費削減額にはなりません。例外対応、顧客対応、品質改善のどこへ振り向けるかを決め、予算や配置を変えるなら別途その意思決定を行います。AIの導入件数ではなく、必要な仕事へ資源が移り、業務全体の価値と負担が改善したかを見ます。

業務分析と投資・組織設計の体系は[IT投資戦略Book](/essays/ai-investment-strategy/)で扱っています。本稿の焦点は、連携という制約が解消された後、残存手順をどの根拠で見直すかです。

AIによる効率化は、業務改革の選択肢の一つです。その前に、業務の存在理由と現在の必要性を分析する。不要な作業を終え、必要な確認を残した先で、AIの役割を選びたいと思います。
