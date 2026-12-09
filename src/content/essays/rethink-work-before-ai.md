---
title: "AI導入の前に、業務を再設計せよ ― ECRSによる業務改革"
summary: "自動連携後も残る転記・照合を架空例に、ECRSの排除・結合・再配置・簡素化を組み合わせて業務を再設計する。必要な統制と後工程への価値を守り、再設計後の業務にAI・既存システム・人間の役割を選ぶ。"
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

この仕事をAIで速くする前に、目的から流れを組み直せないでしょうか。不要な作業をやめるだけでなく、重複をまとめ、順序や役割を変え、複雑な手順を簡単にする。私は、その再設計の後で、必要な仕事を何で実現するか選びたいと思います。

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

<span id="aiで効率化する前に存在理由を問う" aria-hidden="true"></span>

## ECRSで、業務全体を組み直す

現在の手順を速くする前に、業務目的から流れを組み直す。これが、BPR（Business Process Reengineering：業務改革）の視点です。[GAOの業務改革ガイド](https://www.gao.gov/assets/aimd-10.1.15.pdf)も、顧客の必要性や目標に立ち戻り、プロセスとリスクを評価します。米国連邦機関向けの手順を、企業の決裁規則として転用するものではありません。

この事例では、連携がなかった過去と、手順が残る現在を分けます。現在の事実であるAs-Isを調べ、業務要求を満たすTo-Beを描くために、ECRSの四つの問いを使います。[愛媛県のBPR仕様書](https://www.pref.ehime.jp/uploaded/attachment/173905.pdf)にも、排除・結合・再配置・簡素化の意味が示されています。県の施策の成果や目標値を、この架空例の効果として使うものではありません。

- **Eliminate（排除）**：自動連携と役割が重なり、利用先も保存義務もない再入力を廃止します。ただし、独立した照合や障害時の代替として必要な作業まで削りません。
- **Combine（結合）**：二部門が同じ差異を別々に調べているなら、共通の差異記録と調査窓口へまとめ、二重調査を防ぎます。独立した確認や職務分離が必要な役割まで一人へ集約しません。
- **Rearrange（再配置）**：後工程へ渡してから問題を探すのではなく、連携時に検知し、発生元を確認できる部門が先に調査する流れへ変えます。時点と担当を変えるため、必要な情報・権限があるか、後工程の待ちや負担が増えないかを確認します。
- **Simplify（簡素化）**：例外の入力項目と経路を整理し、必要な事実と判断を一度で渡せるようにします。重複する回付は見直しても、必要な承認・証跡や重要な例外を消さない範囲に限ります。

四原則をすべて機械的に適用する必要はありません。この例のTo-Beでは、不要な再入力をなくし、連携時に必要な異常を検知します。差異は共通記録へ集め、発生元を調べられる担当部門へ渡します。必要な情報を整理して権限者が承認・是正し、再検証してから後工程へ進める、という組合せです。

<figure class="diagram diagram-static editorial-figure">
<div class="editorial-wide">
<a class="diagram-light" href="/diagrams/ai-design-essays/integration-and-residual-work-wide-light.svg" aria-label="ECRSを組み合わせた業務再設計案を拡大表示"><img class="diagram-light" src="/diagrams/ai-design-essays/integration-and-residual-work-wide-light.svg" width="680" height="370" alt="架空のTo-Be。Eで不要な再入力を廃止し、Cで差異記録を集約、Rで連携時の検知と担当部門の調査へ再配置し、Sで必要項目と経路を整理する。正常は後工程へ、差異は必要な承認・是正後に再検証する。必要な統制は維持。" loading="lazy" decoding="async" /></a>
<a class="diagram-dark" href="/diagrams/ai-design-essays/integration-and-residual-work-wide-dark.svg" aria-label="ECRSを組み合わせた業務再設計案を拡大表示"><img class="diagram-dark" src="/diagrams/ai-design-essays/integration-and-residual-work-wide-dark.svg" width="680" height="370" alt="架空のTo-Be。Eで不要な再入力を廃止し、Cで差異記録を集約、Rで連携時の検知と担当部門の調査へ再配置し、Sで必要項目と経路を整理する。正常は後工程へ、差異は必要な承認・是正後に再検証する。必要な統制は維持。" loading="lazy" decoding="async" /></a>
</div>
<div class="editorial-narrow">
<a class="diagram-light" href="/diagrams/ai-design-essays/integration-and-residual-work-narrow-light.svg" aria-label="ECRSを組み合わせた業務再設計案を拡大表示"><img class="diagram-light" src="/diagrams/ai-design-essays/integration-and-residual-work-narrow-light.svg" width="280" height="715" alt="架空のTo-Be。Eで不要な再入力を廃止し、Cで差異記録を集約、Rで連携時の検知と担当部門の調査へ再配置し、Sで必要項目と経路を整理する。正常は後工程へ、差異は必要な承認・是正後に再検証する。必要な統制は維持。" loading="lazy" decoding="async" /></a>
<a class="diagram-dark" href="/diagrams/ai-design-essays/integration-and-residual-work-narrow-dark.svg" aria-label="ECRSを組み合わせた業務再設計案を拡大表示"><img class="diagram-dark" src="/diagrams/ai-design-essays/integration-and-residual-work-narrow-dark.svg" width="280" height="715" alt="架空のTo-Be。Eで不要な再入力を廃止し、Cで差異記録を集約、Rで連携時の検知と担当部門の調査へ再配置し、Sで必要項目と経路を整理する。正常は後工程へ、差異は必要な承認・是正後に再検証する。必要な統制は維持。" loading="lazy" decoding="async" /></a>
</div>
</figure>

自動連携が動いていても、すべての照合をやめられるわけではありません。通信の成功だけでは、欠損、重複、締め時点のずれ、誤った業務条件を検出できない場合があります。何を防ぎ、何を検知する統制かを先に決め、通知、未解決時の停止・引継ぎ、独立した照合が必要な条件をTo-Beにも残します。条件を満たせなければ、手動確認を維持した案へ戻ります。

<span id="ecrsで残す仕事を見極める" aria-hidden="true"></span>
<span id="eliminate--まず消せないか" aria-hidden="true"></span>
<span id="eliminateを先に問うが先に実行はしない" aria-hidden="true"></span>
<span id="combine--まとめられないか" aria-hidden="true"></span>
<span id="rearrange--業務の順序や責任を変えられないか" aria-hidden="true"></span>
<span id="simplify--aiを使う前に単純化できないか" aria-hidden="true"></span>
<span id="改善の主体と廃止を決める権限を分ける" aria-hidden="true"></span>
<span id="aiより先にecrsで考える" aria-hidden="true"></span>
<span id="やめる前に困る人と残す責任を確かめる" aria-hidden="true"></span>

<span id="ecrsで不要な業務を見直す" aria-hidden="true"></span>

## 再設計した業務に、実現手段を選ぶ

ECRSで仕事の流れと役割を決めた後に、何をシステムやAIへ任せるかを比較します。次の選択肢は排他的ではなく、同じ目的に対して組み合わせます。

| 選択肢 | この事例での位置づけと確認条件 |
| --- | --- |
| 業務そのものの廃止 | 必要性を失った再入力は行わない。利用先・保存義務・統制を確認する。 |
| 業務手順の再設計 | 差異記録、調査順序、部門の役割、承認経路を組み直す。後工程へ負担を押し付けない。 |
| 既存システムの活用 | 連携・照合・記録の機能が要求を満たすなら再利用する。新しいAIを前提にしない。 |
| 定型処理の自動化 | 条件が明確な欠損・重複等の検知をルール化する。例外・監視・復旧を確認する。 |
| AIによる非定型業務の支援 | 差異の説明や関連情報の整理を支援する。根拠確認、情報管理、誤りの修正負担も比べる。 |
| 人間による判断の維持 | 重要な例外や承認を、必要な権限と情報を持つ人が判断する。処理量と引継ぎも考える。 |

このTo-Beの定型照合と共通記録を既存機能で実現でき、人が例外を判断できるなら、AIを導入しない案も合理的です。非定型情報の整理に負担が残る場合に、AIの支援を試します。AIの採用自体を成果にせず、確認まで含めて業務全体の価値と負担を評価します。

<span id="aiはdxの一部でしかない" aria-hidden="true"></span>
<span id="it戦略とは技術を増やすことではなく選択すること" aria-hidden="true"></span>
<span id="解放した資源の使い道まで決める" aria-hidden="true"></span>
<span id="何でもai化しない" aria-hidden="true"></span>
<span id="効率化できる仕事と残すべき仕事は違う" aria-hidden="true"></span>

## 必要な仕事に、経営資源を振り向ける

現業担当者は改善案をつくる主体ですが、業務や役割を変更する権限をすべて持つとは限りません。業務責任者とシステム責任者が、利用先、統制、データ、復旧への影響を確認し、権限者が再設計案と資源配分を決めます。部門内の軽微な変更と全社の統制変更では、必要な決裁の深さも異なります。

切替前後では、処理の正確さ、差異の見逃し、例外の滞留、後工程の補正、待ち時間を同じ範囲で確かめます。ただ、この架空例で作業時間も照合件数も記録されず、手戻り・例外の記録が乏しく、担当者ごとに方法も違うなら、比較の出発点から調べる必要があります。

一定期間、担当者の作業を観察し、ヒアリングを処理件数や業務記録、後工程での補正と照合します。一部の作業時間を測るなら、通常処理と例外、担当者の違いを含むサンプルかを確かめます。観察した時間は実測、そこから全体へ広げた時間は推定、担当者の負担感は定性的評価として分けます。過去の正確な基準値がなければ、精密な改善率は算出できません。

調査の精度を上げること自体は目的にしません。業務の重要性、変更リスク、調査費用、期待する改善効果に応じ、判断に必要な情報の水準を決めます。定量比較が難しくても、不要な再入力が撤去された、処理経路が減った、例外対応の責任が明確になったことは確認できます。ただし、構造の簡素化だけで工数削減や品質向上まで実現したとは言えません。必要な統制を保てる根拠が足りなければ、対象を絞って観察を続け、変更を保留します。

転記が減っても、後工程の確認が増えれば負担の移転です。障害時の対応も試し、異常を扱えなければ対象を縮小します。

解放された時間は、そのまま人件費削減額にはなりません。例外対応、顧客対応、品質改善のどこへ振り向けるかを決め、予算や配置を変えるなら別途その意思決定を行います。AIの導入件数ではなく、必要な仕事へ資源が移り、業務全体の価値と負担が改善したかを見ます。

業務分析と投資・組織設計の体系は[IT投資戦略Book](/essays/ai-investment-strategy/)で扱っています。本稿は業務目的とプロセスの再設計を扱います。それを支えるソフトウェア資産を何で実現し、維持・代替・廃止するかは、業務設計を受けた別の設計判断です。

業務改革は、廃止することだけではありません。業務目的に立ち戻り、排除・結合・再配置・簡素化を必要な組合せで選び、価値と統制を守る流れへ組み直す。そのうえで、必要な仕事にAI、既存システム、人間のどの力を使うかを決める。私は、この順序で業務を再設計したいと考えています。
