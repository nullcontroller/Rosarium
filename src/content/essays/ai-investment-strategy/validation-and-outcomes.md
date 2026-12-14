---
title: "07. 小さく検証し、業務成果を評価する"
summary: "第Ⅱ部。PoCから成果評価と継続改善へつなぎます。"
layer: publication
publication_format: book
kind: guide
section: essays
status: published
public: true
lifecycle: retired
primaryCategory: value-design
secondaryCategories: [selection-retirement]
entry_points: [ai, dx]
tags: [IT投資戦略, 業務改革, 組織能力]
published_at: "2026-12-06"
created_at: "2026-12-06"
last_updated: "2026-12-06"
series: ai-investment-strategy
series_title: "AI時代のIT投資戦略 ― 企業が蓄積すべきは技術ではなく判断力である"
order: 7
lifecycle_reason: "著者の承認に基づき、論点を統合先へ集約しました。"
---

## 小さく検証し、出力ではなく業務成果まで評価する

分析、業務の見直し、役割設計、要件化、投資判断、検証、成果評価を行き来して改善します。固定した直線的工程ではありません。例外が整理できなければ分析へ戻り、運用負担が大きければ自動化範囲を縮めます。

**PoC**（Proof of Concept：概念実証）では、仮説の実現可能性を確かめます。仮想例なら、権限を限定した架空の申請と規程を使い、根拠候補を適切に出せるか試します。**MVP**（Minimum Viable Product）は、必要最小限の価値を提供して利用から学ぶ対象であり、技術の動作確認だけとは区別します。**パイロット**は、範囲を限定した実運用に近い試行で、役割、負荷、例外、利用者への影響を確かめます。

これらは名称だけで安全性を決める段階表ではありません。実データを使うなら、試行でも権限・利用許諾・情報管理が必要です。安全性や監査の条件を「試験だから」と省略しません。技術的に動くことを確認したPoCを、本番で効果を確認した実績として扱わないことも重要です。

仮想例では、AIが申請内容を正しく要約しても、確認画面が読みにくければ受付担当者の仕事は増えます。利用回数が増えても、承認の手戻りが増えれば目的を達成していません。

<figure class="diagram diagram-static editorial-figure">
  <div class="editorial-wide">
    <a class="diagram-light" href="/diagrams/editorial/operational-reform-evaluation-wide-light.svg" aria-label="出力品質・利用・業務成果を分けるを拡大表示"><img class="diagram-light" src="/diagrams/editorial/operational-reform-evaluation-wide-light.svg" alt="AIの出力品質、現業による利用と確認、業務全体の成果を別々の対象として測定する。目的と導入前の基準に照らして合わせて評価し、次の改善を決める。精度から成果への自動的な因果関係は示さない。" width="680" height="330" loading="lazy" decoding="async" /></a>
    <a class="diagram-dark" href="/diagrams/editorial/operational-reform-evaluation-wide-dark.svg" aria-label="出力品質・利用・業務成果を分けるを拡大表示"><img class="diagram-dark" src="/diagrams/editorial/operational-reform-evaluation-wide-dark.svg" alt="AIの出力品質、現業による利用と確認、業務全体の成果を別々の対象として測定する。目的と導入前の基準に照らして合わせて評価し、次の改善を決める。精度から成果への自動的な因果関係は示さない。" width="680" height="330" loading="lazy" decoding="async" /></a>
  </div>
  <div class="editorial-narrow">
    <a class="diagram-light" href="/diagrams/editorial/operational-reform-evaluation-narrow-light.svg" aria-label="出力品質・利用・業務成果を分けるを拡大表示"><img class="diagram-light" src="/diagrams/editorial/operational-reform-evaluation-narrow-light.svg" alt="AIの出力品質、現業による利用と確認、業務全体の成果を別々の対象として測定する。目的と導入前の基準に照らして合わせて評価し、次の改善を決める。精度から成果への自動的な因果関係は示さない。" width="280" height="600" loading="lazy" decoding="async" /></a>
    <a class="diagram-dark" href="/diagrams/editorial/operational-reform-evaluation-narrow-dark.svg" aria-label="出力品質・利用・業務成果を分けるを拡大表示"><img class="diagram-dark" src="/diagrams/editorial/operational-reform-evaluation-narrow-dark.svg" alt="AIの出力品質、現業による利用と確認、業務全体の成果を別々の対象として測定する。目的と導入前の基準に照らして合わせて評価し、次の改善を決める。精度から成果への自動的な因果関係は示さない。" width="280" height="600" loading="lazy" decoding="async" /></a>
  </div>
</figure>

**アウトプット**は作成した機能や文書など、活動から直接得られる成果物です。**アウトカム**は、利用者や業務に生じる変化です。システム完成は前者であり、根拠に基づく判断が滞りなく行えるかは後者として確認します。

**KGI**（Key Goal Indicator）を目的達成の指標、**KPI**（Key Performance Indicator）を進捗や状態を捉える指標として用いるなら、両者の関係は仮説として説明します。例えば、期限内に必要な判断が完了した割合を成果の指標候補とし、根拠候補の適合、再照会、修正、例外滞留を経路の確認に使います。KPIが良くなれば必ずKGIも改善するとは扱いません。

| 評価対象 | 仮想例で確かめること |
| --- | --- |
| AIの出力品質 | 要点の欠落、根拠条項との不一致、誤った提案。例外を含む評価データで確認する。 |
| 業務適合と定着 | 担当者が理由を理解し、必要な訂正や停止を行えるか。利用しない理由も確認する。 |
| 時間と手戻り | 操作時間だけでなく確認・補正・照会・待ち時間を測る。作業の分母と測定範囲を固定する。 |
| 関係者への影響 | 申請者の再提出、後続部門の補正、顧客の不利益など、部門外へ負担が移っていないか。 |
| 経済性と継続性 | 便益、維持費、レビュー工数、次の改善を現業が構想できるか。 |

導入前のベースライン、申請の種類と難易度、件数、対象期間、測定方法をそろえます。繁忙期や規程変更など、比較を歪める要因も記録します。[英国政府のサービス指標設計](https://www.gov.uk/service-manual/measuring-success/how-to-set-performance-metrics-for-your-service)も、目的から測定へつなげる考え方を示しています。公共サービス固有の必須指標をそのまま転用するものではありません。

削減工数に単価を掛けた試算と、実際に支出が減ったことを区別します。空いた時間を何に再配分したか、品質が維持されたかまで確認します。モデル変更や規程改訂後も評価を続け、効果が見えなければ方式や対象範囲を戻せるようにします。
