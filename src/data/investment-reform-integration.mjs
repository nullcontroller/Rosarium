/** Author-approved Book migration. HTTP 200 compatibility HTML, not HTTP 301. */
export const investmentBookIntegrations = [
  {
    "sourceId": "essays/ai-investment-and-organizational-judgment",
    "targetId": "essays/ai-investment-strategy",
    "compatibility": {
      "from": "/essays/ai-investment-and-organizational-judgment/",
      "to": "/essays/ai-investment-strategy/",
      "disposition": "簡素化",
      "bookmarkTo": "/essays/ai-investment-strategy/",
      "fragments": {
        "aiの進化によって投資すべき能力が変わる": "/essays/ai-investment-strategy/#第ⅰ部なぜ業務改革の習慣を変えるのか",
        "依頼先ではなく業務改革の習慣を変える": "/essays/ai-investment-strategy/#第ⅰ部なぜ業務改革の習慣を変えるのか",
        "ai技術の陳腐化と投資回収": "/essays/ai-investment-strategy/investment-lifetime/#技術の寿命と総コストから投資回収を考える",
        "動く期間と維持する合理性がある期間を分ける": "/essays/ai-investment-strategy/investment-lifetime/#動く期間と維持する合理性がある期間を分ける",
        "tcoは作った後まで含める": "/essays/ai-investment-strategy/investment-lifetime/#総コストは作った後まで含める",
        "総コストは作った後まで含める": "/essays/ai-investment-strategy/investment-lifetime/#総コストは作った後まで含める",
        "要件定義書を得ることと要件定義能力を得ることは違う": "/essays/ai-investment-strategy/to-be-and-requirements/#不要な仕事を見直しto-beと要件を具体化する",
        "fdeへの投資によって企業に何が残るのか": "/essays/ai-investment-strategy/fde-and-capabilities/#fdeへの投資と三つの内製化",
        "内製化するものを三つに分ける": "/essays/ai-investment-strategy/fde-and-capabilities/#内製化するものを三つに分ける",
        "社内fdeを設置すれば解決するのか": "/essays/ai-investment-strategy/fde-and-capabilities/#社内fdeでも越える必要がある業務知識の境界",
        "企業固有の知識を再利用できる利点": "/essays/ai-investment-strategy/fde-and-capabilities/#企業固有の知識を再利用できる利点",
        "同じ会社でも業務分析は省略できない": "/essays/ai-investment-strategy/business-analysis/#目的境界タスクから現状を理解する",
        "三つの組織モデルを判断能力が残る場所から比較する": "/essays/ai-investment-strategy/organization-models/#三つの組織モデルを判断能力が残る場所から比較する",
        "現業を理解する社員をストラテジストへ育成する": "/essays/ai-investment-strategy/business-analysis/#第ⅱ部現業担当者はどう改革を構想するか",
        "現業主体の改革にも弱点がある": "/essays/ai-investment-strategy/governance-and-risks/#現業主体にもあるリスクを組織で抑える",
        "既存業務への固執": "/essays/ai-investment-strategy/governance-and-risks/#現業主体にもあるリスクを組織で抑える",
        "部門単位の局所最適": "/essays/ai-investment-strategy/governance-and-risks/#現業主体にもあるリスクを組織で抑える",
        "技術的専門性の不足": "/essays/ai-investment-strategy/governance-and-risks/#現業主体にもあるリスクを組織で抑える",
        "判断能力の属人化": "/essays/ai-investment-strategy/learning-and-inheritance/#育成評価知識継承を日常の改革へ結び付ける",
        "現業主体と横断的専門支援を両立する": "/essays/ai-investment-strategy/governance-and-risks/#現業の自律性と横断的専門支援統制を両立する",
        "fdeを活用することとfdeに依存することは違う": "/essays/ai-investment-strategy/governance-and-risks/#現業の自律性と横断的専門支援統制を両立する",
        "人材育成を成立させる組織設計": "/essays/ai-investment-strategy/learning-and-inheritance/#育成評価知識継承を日常の改革へ結び付ける",
        "システムへの投資と組織能力への投資": "/essays/ai-investment-strategy/resource-allocation/#システムと組織能力へ経営資源を配分する",
        "支援者の配置も費用と残る能力で評価する": "/essays/ai-investment-strategy/resource-allocation/#支援者の配置も費用と残る能力で評価する",
        "it投資の判断チェック": "/essays/ai-investment-strategy/resource-allocation/#システムと組織能力へ経営資源を配分する",
        "まとめ": "/essays/ai-investment-strategy/conclusion/#まとめ",
        "ai時代に変えるべきは業務改革の習慣である": "/essays/ai-investment-strategy/conclusion/#ai時代に変えるべきは業務改革の習慣である",
        "参考資料": "/essays/ai-investment-strategy/references/#参考資料"
      }
    }
  },
  {
    "sourceId": "essays/ai-operational-reform-and-strategist",
    "targetId": "essays/ai-investment-strategy",
    "compatibility": {
      "from": "/essays/ai-operational-reform-and-strategist/",
      "to": "/essays/ai-investment-strategy/",
      "disposition": "簡素化",
      "bookmarkTo": "/essays/ai-investment-strategy/",
      "fragments": {
        "依頼先ではなく改革の主体を変える": "/essays/ai-investment-strategy/#第ⅰ部なぜ業務改革の習慣を変えるのか",
        "現業担当者から改革を構想するストラテジストへ": "/essays/ai-investment-strategy/business-analysis/#第ⅱ部現業担当者はどう改革を構想するか",
        "現状を目的に応じた見方で分析する": "/essays/ai-investment-strategy/business-analysis/#目的境界タスクから現状を理解する",
        "自動化の前に残す仕事を選ぶ": "/essays/ai-investment-strategy/to-be-and-requirements/#不要な仕事を見直しto-beと要件を具体化する",
        "to-be業務を要求と実現条件に分ける": "/essays/ai-investment-strategy/to-be-and-requirements/#不要な仕事を見直しto-beと要件を具体化する",
        "人間aiシステムの役割を選び直す": "/essays/ai-investment-strategy/delegation-and-responsibility/#人間aiシステムへ何を任せるか",
        "委任する作業と残る責任を設計する": "/essays/ai-investment-strategy/delegation-and-responsibility/#人間aiシステムへ何を任せるか",
        "業務知識をaiと組織の両方で使える形にする": "/essays/ai-investment-strategy/knowledge-and-context/#業務知識とコンテキストを更新継承できる形にする",
        "小さく試し結果から設計へ戻る": "/essays/ai-investment-strategy/validation-and-outcomes/#小さく検証し出力ではなく業務成果まで評価する",
        "精度利用業務成果を分けて評価する": "/essays/ai-investment-strategy/validation-and-outcomes/#小さく検証し出力ではなく業務成果まで評価する",
        "現業と横断的専門支援を組み合わせる": "/essays/ai-investment-strategy/governance-and-risks/#現業の自律性と横断的専門支援統制を両立する",
        "現業主体にもあるリスクを抑える": "/essays/ai-investment-strategy/governance-and-risks/#現業主体にもあるリスクを組織で抑える",
        "人材育成と評価制度を改革の実践へ結び付ける": "/essays/ai-investment-strategy/learning-and-inheritance/#育成評価知識継承を日常の改革へ結び付ける",
        "it投資戦略との接続": "/essays/ai-investment-strategy/resource-allocation/#システムと組織能力へ経営資源を配分する",
        "現業担当者の業務改革チェック": "/essays/ai-investment-strategy/to-be-and-requirements/#不要な仕事を見直しto-beと要件を具体化する",
        "まとめ": "/essays/ai-investment-strategy/conclusion/#まとめ",
        "参考資料と本稿の位置づけ": "/essays/ai-investment-strategy/references/#参考資料"
      }
    }
  }
];
export const investmentReformIntegration = investmentBookIntegrations.find(plan => plan.sourceId === "essays/ai-operational-reform-and-strategist");
