import { investmentBookIntegrations } from "./investment-reform-integration.mjs";
import { standaloneIntegrationPlans } from "./standalone-integrations.mjs";
import { caseIntegrationPlans } from "./case-integrations.mjs";
/** Approved compatibility URLs. Identity, publication state and article sources are unchanged. */
export const compatibilityUrls = [
  ...[
  {
    "from": "/cases/asset-management-app-a-architecture/system-requirements/",
    "to": "/cases/asset-management-app-a-architecture/business-requirements/#要求を機能と品質へ具体化する",
    "disposition": "他ページへ統合",
    "fragments": {
      "業務上の要求をシステムの条件へ具体化する": "/cases/asset-management-app-a-architecture/business-requirements/#要求を機能と品質へ具体化する",
      "table-2-title": "/cases/asset-management-app-a-architecture/business-requirements/#要求を機能と品質へ具体化する",
      "金融計算は前提と評価範囲からそろえる": "/cases/asset-management-app-a-architecture/business-requirements/#要求を機能と品質へ具体化する",
      "個人利用に必要な非機能品質を選ぶ": "/cases/asset-management-app-a-architecture/business-requirements/#要求を機能と品質へ具体化する"
    }
  },
  {
    "from": "/cases/asset-management-app-a-architecture/architecture/",
    "to": "/cases/asset-management-app-a-architecture/business-requirements/#管理方法の見直しにも要求を使う",
    "disposition": "他ページへ統合",
    "fragments": {
      "道具を替える前に仕事を選び直す": "/cases/asset-management-app-a-architecture/business-requirements/#管理方法の見直しにも要求を使う",
      "ecrsを実際の仕事の変更に使う": "/cases/asset-management-app-a-architecture/business-requirements/#管理方法の見直しにも要求を使う",
      "画面を移す前に仕事の流れを変える": "/cases/asset-management-app-a-architecture/business-requirements/#管理方法の見直しにも要求を使う",
      "四つの問いを同じ管理業務へ適用する": "/cases/asset-management-app-a-architecture/business-requirements/#管理方法の見直しにも要求を使う",
      "二重管理をやめても確認はなくさない": "/cases/asset-management-app-a-architecture/business-requirements/#管理方法の見直しにも要求を使う",
      "改善をどう評価するか": "/cases/asset-management-app-a-architecture/business-requirements/#管理方法の見直しにも要求を使う",
      "手動管理を減らすために業務の流れを変える": "/cases/asset-management-app-a-architecture/business-requirements/#管理方法の見直しにも要求を使う",
      "figure-2-title": "/cases/asset-management-app-a-architecture/business-requirements/#管理方法の見直しにも要求を使う",
      "figure-2-caption": "/cases/asset-management-app-a-architecture/business-requirements/#管理方法の見直しにも要求を使う",
      "ecrsを具体的な仕事の変更へつなげる": "/cases/asset-management-app-a-architecture/business-requirements/#管理方法の見直しにも要求を使う"
    }
  },
  {
    "from": "/cases/asset-management-app-a-architecture/backup-and-recovery/",
    "to": "/cases/asset-management-app-a-architecture/development-management/#日常運用と失敗時の復旧を設計する",
    "disposition": "他ページへ統合",
    "fragments": {
      "作れることと作る必要があることを分ける": "/cases/asset-management-app-a-architecture/development-management/#日常運用と失敗時の復旧を設計する",
      "共通の計算と整合したデータを保つ": "/cases/asset-management-app-a-architecture/development-management/#日常運用と失敗時の復旧を設計する",
      "次の変更と復旧まで考えておく": "/cases/asset-management-app-a-architecture/development-management/#日常運用と失敗時の復旧を設計する",
      "同じ事実から同じ計算を使う": "/cases/asset-management-app-a-architecture/development-management/#日常運用と失敗時の復旧を設計する",
      "失敗時の振る舞いを決める": "/cases/asset-management-app-a-architecture/development-management/#日常運用と失敗時の復旧を設計する",
      "バックアップを保存と復旧の両方で考える": "/cases/asset-management-app-a-architecture/development-management/#日常運用と失敗時の復旧を設計する",
      "aiによる開発でも受入条件を変えない": "/cases/asset-management-app-a-architecture/development-management/#日常運用と失敗時の復旧を設計する",
      "計算がそろうことと正しいことを分けて確かめる": "/cases/asset-management-app-a-architecture/development-management/#日常運用と失敗時の復旧を設計する",
      "保存と外部取得の失敗を扱う": "/cases/asset-management-app-a-architecture/development-management/#日常運用と失敗時の復旧を設計する",
      "復旧と保守まで含めて必要十分にする": "/cases/asset-management-app-a-architecture/development-management/#日常運用と失敗時の復旧を設計する"
    }
  }
],
  ...investmentBookIntegrations.map(plan => plan.compatibility),
  ...standaloneIntegrationPlans.map(plan => plan.compatibility),
  caseIntegrationPlans[0].compatibility,
  {
    "from": "/ai-design/applicability/",
    "to": "/system-design/#requirements",
    "disposition": "他ページへ統合",
    "fragments": {
      "toc-entry-foundations/applicability-and-delegation": "/foundations/applicability-and-delegation/"
    }
  },
  {
    "from": "/ai-design/architecture/",
    "to": "/system-design/#architecture",
    "disposition": "他ページへ統合",
    "fragments": {
      "toc-entry-architecture/requirements-to-system-method": "/architecture/requirements-to-system-method/",
      "toc-entry-architecture/reference-architecture": "/architecture/reference-architecture/",
      "toc-entry-architecture/prompts-as-interfaces": "/architecture/prompts-as-interfaces/",
      "toc-entry-architecture/security-threat-modeling": "/architecture/security-threat-modeling/",
      "toc-entry-architecture/cost-latency-routing": "/architecture/cost-latency-routing/"
    }
  },
  {
    "from": "/ai-design/evaluation-hitl/",
    "to": "/system-design/#quality",
    "disposition": "他ページへ統合",
    "fragments": {
      "toc-entry-evaluation-hitl/datasets-and-regression": "/evaluation-hitl/qa-evaluation/#former-datasets-and-regression",
      "toc-entry-evaluation-hitl/qa-evaluation": "/evaluation-hitl/qa-evaluation/",
      "toc-entry-evaluation-hitl/code-evaluation-acceptance": "/evaluation-hitl/code-evaluation-acceptance/"
    }
  },
  {
    "from": "/ai-design/",
    "to": "/system-design/#requirements",
    "disposition": "他ページへ統合",
    "fragments": {
      "value-first-design": "/system-design/#requirements",
      "applied-ai-areas": "/system-design/#requirements",
      "toc-価値-ai適用判断": "/system-design/#requirements",
      "toc-業務全体の効果": "/system-design/#requirements",
      "toc-責任境界-human-in-the-loop": "/system-design/#requirements",
      "toc-knowledge-context設計": "/system-design/#requirements",
      "toc-ai評価設計": "/system-design/#requirements",
      "toc-aiアーキテクチャ-既存システム統合": "/system-design/#requirements",
      "toc-agent-tool-workflow設計": "/system-design/#requirements",
      "toc-aiセキュリティ-権限制御": "/system-design/#requirements",
      "toc-ai導入-定着-改善": "/system-design/#requirements",
      "toc-監視-再評価-終了": "/system-design/#requirements",
      "design-articles": "/system-design/#requirements",
      "toc-ai適用判断": "/system-design/#requirements",
      "toc-entry-foundations/applicability-and-delegation": "/foundations/applicability-and-delegation/",
      "toc-責任境界-制御": "/system-design/#requirements",
      "toc-entry-evaluation-hitl/responsibility-and-hitl": "/evaluation-hitl/responsibility-and-hitl/",
      "toc-entry-foundations/layered-hallucination-controls": "/foundations/layered-hallucination-controls/",
      "toc-entry-foundations/answer-scope": "/foundations/answer-scope/",
      "toc-entry-foundations/guardrail-models": "/foundations/guardrail-models/",
      "toc-ナレッジ-コンテキスト": "/system-design/#requirements",
      "toc-entry-knowledge-context/instruction-knowledge-evidence": "/knowledge-context/prompt-structure/#former-instruction-knowledge-evidence",
      "toc-entry-knowledge-context/human-and-ai-documentation": "/knowledge-context/human-and-ai-documentation/",
      "toc-entry-knowledge-context/prompt-structure": "/knowledge-context/prompt-structure/",
      "toc-entry-knowledge-context/qa-behavior-constraints": "/knowledge-context/qa-behavior-constraints/",
      "toc-entry-knowledge-context/prompt-failure-modes": "/knowledge-context/prompt-failure-modes/",
      "toc-評価-ヒューマンレビュー": "/system-design/#requirements",
      "toc-entry-evaluation-hitl/datasets-and-regression": "/evaluation-hitl/qa-evaluation/#former-datasets-and-regression",
      "toc-entry-evaluation-hitl/qa-evaluation": "/evaluation-hitl/qa-evaluation/",
      "toc-entry-evaluation-hitl/code-evaluation-acceptance": "/evaluation-hitl/code-evaluation-acceptance/",
      "toc-システムアーキテクチャ": "/system-design/#requirements",
      "toc-entry-architecture/requirements-to-system-method": "/architecture/requirements-to-system-method/",
      "toc-entry-architecture/reference-architecture": "/architecture/reference-architecture/",
      "toc-entry-architecture/prompts-as-interfaces": "/architecture/prompts-as-interfaces/",
      "toc-entry-architecture/security-threat-modeling": "/architecture/security-threat-modeling/",
      "toc-entry-architecture/cost-latency-routing": "/architecture/cost-latency-routing/",
      "toc-ソフトウェア開発": "/system-design/#requirements",
      "toc-entry-software-engineering/development-workflow": "/software-engineering/development-workflow/",
      "toc-entry-software-engineering/code-maintenance-context": "/software-engineering/code-maintenance-context/",
      "toc-entry-software-engineering/multi-ai-orchestration": "/software-engineering/multi-ai-orchestration/",
      "toc-ライフサイクル-運用": "/system-design/#requirements",
      "toc-entry-architecture/observability-and-slo": "/architecture/change-and-reevaluation/#former-observability-and-slo",
      "toc-entry-architecture/change-and-reevaluation": "/architecture/change-and-reevaluation/",
      "toc-entry-knowledge-context/qa-operations": "/knowledge-context/qa-operations/",
      "value-applicability": "/foundations/applicability-and-delegation/",
      "business-efficiency": "/foundations/ai-business-design/evaluating-business-efficiency/",
      "responsibility-hitl": "/evaluation-hitl/responsibility-and-hitl/",
      "knowledge-context": "/system-design/#knowledge-context",
      "evaluation": "/system-design/#quality",
      "architecture-integration": "/architecture/reference-architecture/",
      "agent-workflow": "/software-engineering/multi-ai-orchestration/",
      "security-authority": "/architecture/security-threat-modeling/",
      "adoption-operation": "/practices/adoption-governance/",
      "lifecycle": "/system-design/#requirements"
    }
  },
  {
    "from": "/ai-design/knowledge-context/",
    "to": "/system-design/#knowledge-context",
    "disposition": "他ページへ統合",
    "fragments": {
      "toc-entry-knowledge-context/instruction-knowledge-evidence": "/knowledge-context/prompt-structure/#former-instruction-knowledge-evidence",
      "toc-entry-knowledge-context/human-and-ai-documentation": "/knowledge-context/human-and-ai-documentation/",
      "toc-entry-knowledge-context/prompt-structure": "/knowledge-context/prompt-structure/",
      "toc-entry-knowledge-context/qa-behavior-constraints": "/knowledge-context/qa-behavior-constraints/",
      "toc-entry-knowledge-context/prompt-failure-modes": "/knowledge-context/prompt-failure-modes/"
    }
  },
  {
    "from": "/ai-design/lifecycle-operations/",
    "to": "/system-design/#requirements",
    "disposition": "他ページへ統合",
    "fragments": {
      "toc-entry-architecture/observability-and-slo": "/architecture/change-and-reevaluation/#former-observability-and-slo",
      "toc-entry-architecture/change-and-reevaluation": "/architecture/change-and-reevaluation/",
      "toc-entry-knowledge-context/qa-operations": "/knowledge-context/qa-operations/"
    }
  },
  {
    "from": "/ai-design/responsibility-control/",
    "to": "/system-design/#quality",
    "disposition": "他ページへ統合",
    "fragments": {
      "toc-entry-evaluation-hitl/responsibility-and-hitl": "/evaluation-hitl/responsibility-and-hitl/",
      "toc-entry-foundations/layered-hallucination-controls": "/foundations/layered-hallucination-controls/",
      "toc-entry-foundations/answer-scope": "/foundations/answer-scope/",
      "toc-entry-foundations/guardrail-models": "/foundations/guardrail-models/"
    }
  },
  {
    "from": "/ai-design/software-engineering/",
    "to": "/system-design/#development",
    "disposition": "他ページへ統合",
    "fragments": {
      "toc-entry-software-engineering/development-workflow": "/software-engineering/development-workflow/",
      "toc-entry-software-engineering/code-maintenance-context": "/software-engineering/code-maintenance-context/",
      "toc-entry-software-engineering/multi-ai-orchestration": "/software-engineering/multi-ai-orchestration/"
    }
  },
  {
    "from": "/ai-mathematics/",
    "to": "/ai/#math-principles",
    "disposition": "他ページへ統合",
    "fragments": {
      "toc-生成aiの振る舞いを数学で理解する": "/ai/#math-principles",
      "toc-学習-確率-計算の原理を学ぶ": "/ai/#math-principles",
      "toc-entry-foundations/conditional-probability": "/foundations/conditional-probability/",
      "toc-entry-foundations/language-model-loss": "/foundations/language-model-loss/",
      "toc-entry-foundations/temperature-design": "/foundations/conditional-probability/#former-temperature-design",
      "toc-entry-foundations/attention-information-flow": "/foundations/attention-information-flow/",
      "toc-entry-foundations/attention-efficiency": "/foundations/attention-information-flow/#former-attention-efficiency",
      "toc-entry-foundations/mixture-of-experts": "/foundations/mixture-of-experts/",
      "toc-entry-foundations/state-space-sequence-models": "/foundations/state-space-sequence-models/",
      "toc-entry-foundations/in-context-learning": "/foundations/in-context-learning/",
      "toc-entry-foundations/diffusion-language-models": "/foundations/diffusion-language-models/",
      "toc-entry-foundations/policy-gradient-learning": "/foundations/policy-gradient-learning/",
      "toc-entry-foundations/preference-learning-dpo": "/foundations/preference-learning-dpo/",
      "toc-entry-foundations/verifiable-reward-reasoning": "/foundations/verifiable-reward-reasoning/",
      "toc-entry-foundations/test-time-compute-allocation": "/foundations/test-time-compute-allocation/",
      "toc-entry-foundations/compute-optimal-scaling": "/foundations/compute-optimal-scaling/",
      "toc-entry-foundations/speculative-decoding": "/foundations/speculative-decoding/",
      "toc-entry-foundations/mechanistic-interpretability": "/foundations/mechanistic-interpretability/",
      "toc-entry-foundations/transformer-computational-limits": "/foundations/transformer-computational-limits/",
      "toc-entry-foundations/neural-symbolic-proof": "/foundations/neural-symbolic-proof/",
      "toc-仕組みと設計へつなぐ": "/ai/#math-principles"
    }
  },
  {
    "from": "/ai-theory/",
    "to": "/ai/#generation-errors",
    "disposition": "他ページへ統合",
    "fragments": {
      "toc-生成aiの仕組みから振る舞いを理解する": "/ai/#generation-errors",
      "toc-生成と誤答の仕組み": "/ai/#generation-errors",
      "toc-entry-foundations/hallucination-mechanisms": "/foundations/hallucination-mechanisms/",
      "toc-数理の基礎とシステム設計へ進む": "/ai/#generation-errors"
    }
  },
  {
    "from": "/architecture/agents-tools-and-workflows/",
    "to": "/software-engineering/multi-ai-orchestration/",
    "disposition": "簡素化",
    "fragments": {}
  },
  {
    "from": "/architecture/",
    "to": "/system-design/#architecture",
    "disposition": "廃止",
    "fragments": {
      "toc-ai設計": "/system-design/#architecture",
      "toc-entry-architecture/change-and-reevaluation": "/architecture/change-and-reevaluation/",
      "toc-entry-architecture/cost-latency-routing": "/architecture/cost-latency-routing/",
      "toc-entry-architecture/observability-and-slo": "/architecture/change-and-reevaluation/#former-observability-and-slo",
      "toc-entry-architecture/prompts-as-interfaces": "/architecture/prompts-as-interfaces/",
      "toc-entry-architecture/reference-architecture": "/architecture/reference-architecture/",
      "toc-entry-architecture/requirements-to-system-method": "/architecture/requirements-to-system-method/",
      "toc-entry-architecture/security-threat-modeling": "/architecture/security-threat-modeling/"
    }
  },
  {
    "from": "/articles/",
    "to": "/ai/",
    "disposition": "簡素化",
    "fragments": {}
  },
  {
    "from": "/books/",
    "to": "/cases/",
    "disposition": "簡素化",
    "fragments": {}
  },
  {
    "from": "/career/details/",
    "to": "/career/",
    "disposition": "簡素化",
    "fragments": {}
  },
  {
    "from": "/career/profile/",
    "to": "/career/",
    "disposition": "簡素化",
    "fragments": {}
  },
  {
    "from": "/cases/ai-technical-investigation/investigation-principles/",
    "to": "/cases/ai-technical-investigation/memory-leak-investigation/",
    "disposition": "簡素化",
    "fragments": {}
  },
  {
    "from": "/cases/customer-support-ai-dx/continuous-improvement/",
    "to": "/cases/customer-support-ai-dx/poc-metadata-improvement/",
    "disposition": "簡素化",
    "fragments": {}
  },
  {
    "from": "/cases/design-studies/",
    "to": "/cases/customer-support-ai-dx/#virtual-designs",
    "disposition": "他ページへ統合",
    "fragments": {
      "toc-発展ケーススタディ一覧": "/cases/customer-support-ai-dx/#virtual-designs",
      "toc-entry-cases/design-studies/inquiry-analysis": "/cases/design-studies/inquiry-analysis/",
      "toc-entry-cases/design-studies/metadata-batch": "/cases/design-studies/metadata-batch/",
      "toc-entry-cases/design-studies/qualification-testing": "/cases/design-studies/qualification-testing/",
      "toc-entry-cases/design-studies/data-migration": "/cases/design-studies/data-migration/",
      "toc-entry-cases/design-studies/rag-security": "/cases/design-studies/rag-security/",
      "toc-entry-cases/design-studies/document-lifecycle": "/cases/design-studies/document-lifecycle/"
    }
  },
  {
    "from": "/cases/understanding-systems-as-capability/",
    "to": "/cases/system-understanding/",
    "disposition": "簡素化",
    "fragments": {}
  },
  {
    "from": "/dx/business-transformation/",
    "to": "/dx/#business-transformation",
    "disposition": "他ページへ統合",
    "fragments": {
      "dx-theme-articles": "/dx/#business-transformation",
      "toc-entry-foundations/ai-business-design": "/foundations/ai-business-design/",
      "toc-entry-essays/rethink-work-before-ai": "/essays/rethink-work-before-ai/"
    }
  },
  {
    "from": "/dx/continuous-value/",
    "to": "/dx/#continuous-value",
    "disposition": "他ページへ統合",
    "fragments": {
      "dx-theme-articles": "/dx/#continuous-value",
      "toc-entry-essays/ai-essence": "/essays/ai-essence/",
      "toc-entry-essays/from-ai-efficiency-to-value": "/essays/from-ai-efficiency-to-value/",
      "toc-entry-practices/education-and-capability": "/practices/adoption-governance/#former-education-and-capability",
      "toc-entry-practices/adoption-governance": "/practices/adoption-governance/",
      "toc-entry-essays/trust-in-ai-generated-content": "/essays/trust-in-ai-generated-content/"
    }
  },
  {
    "from": "/dx/selection-retirement/",
    "to": "/planning/#reading",
    "disposition": "他ページへ統合",
    "fragments": {
      "dx-theme-articles": "/planning/#reading",
      "toc-entry-essays/it-strategy-and-not-building": "/essays/it-strategy-and-not-building/"
    }
  },
  {
    "from": "/dx/system-transformation/",
    "to": "/system-design/#requirements",
    "disposition": "他ページへ統合",
    "fragments": {
      "dx-theme-articles": "/system-design/#requirements",
      "toc-entry-architecture/requirements-to-system-method": "/architecture/requirements-to-system-method/",
      "toc-entry-architecture/reference-architecture": "/architecture/reference-architecture/",
      "toc-entry-evaluation-hitl/responsibility-and-hitl": "/evaluation-hitl/responsibility-and-hitl/",
      "toc-entry-essays/legacy-change-and-retirement": "/essays/legacy-change-and-retirement/"
    }
  },
  {
    "from": "/dx/value-design/",
    "to": "/planning/#investment",
    "disposition": "他ページへ統合",
    "fragments": {
      "dx-theme-articles": "/planning/#investment",
      "toc-entry-essays/ai-investment-value-cost-evolution": "/essays/it-strategy-and-not-building/#former-ai-investment-value-cost-evolution",
      "toc-entry-foundations/applicability-and-delegation": "/foundations/applicability-and-delegation/"
    }
  },
  {
    "from": "/essays/ai-use-and-operation/",
    "to": "/essays/ai-capability-and-organization/",
    "disposition": "簡素化",
    "fragments": {}
  },
  {
    "from": "/essays/",
    "to": "/sitemap/#choose-domain",
    "disposition": "廃止",
    "fragments": {
      "toc-entry-essays/ai-adoption-success-and-value": "/essays/ai-adoption-success-and-value/",
      "toc-entry-essays/ai-capability-and-organization": "/essays/ai-capability-and-organization/",
      "toc-entry-essays/ai-case-sharing-and-judgment": "/essays/ai-case-sharing-and-judgment/",
      "toc-entry-essays/ai-essence": "/essays/ai-essence/",
      "toc-entry-essays/ai-intellectual-collaboration": "/essays/ai-intellectual-collaboration/",
      "toc-entry-essays/ai-investment-value-cost-evolution": "/essays/it-strategy-and-not-building/#former-ai-investment-value-cost-evolution",
      "toc-entry-essays/ai-operation-management-improvement": "/essays/ai-operation-management-improvement/",
      "toc-entry-essays/ai-verification-cost-and-learning": "/essays/ai-verification-cost-and-learning/",
      "toc-entry-essays/from-ai-efficiency-to-value": "/essays/from-ai-efficiency-to-value/",
      "toc-entry-essays/it-strategy-and-not-building": "/essays/it-strategy-and-not-building/",
      "toc-entry-essays/legacy-change-and-retirement": "/essays/legacy-change-and-retirement/",
      "toc-entry-essays/rethink-work-before-ai": "/essays/rethink-work-before-ai/",
      "toc-entry-essays/trust-in-ai-generated-content": "/essays/trust-in-ai-generated-content/"
    }
  },
  {
    "from": "/essays/what-not-to-build-with-ai/",
    "to": "/essays/it-strategy-and-not-building/",
    "disposition": "簡素化",
    "fragments": {}
  },
  {
    "from": "/evaluation-hitl/customer-support-qa-poc/",
    "to": "/cases/customer-support-ai-dx/poc-metadata-improvement/",
    "disposition": "簡素化",
    "fragments": {}
  },
  {
    "from": "/evaluation-hitl/",
    "to": "/system-design/#quality",
    "disposition": "廃止",
    "fragments": {
      "toc-ai設計": "/system-design/#quality",
      "toc-entry-evaluation-hitl/code-evaluation-acceptance": "/evaluation-hitl/code-evaluation-acceptance/",
      "toc-entry-evaluation-hitl/datasets-and-regression": "/evaluation-hitl/qa-evaluation/#former-datasets-and-regression",
      "toc-entry-evaluation-hitl/qa-evaluation": "/evaluation-hitl/qa-evaluation/",
      "toc-entry-evaluation-hitl/responsibility-and-hitl": "/evaluation-hitl/responsibility-and-hitl/"
    }
  },
  {
    "from": "/foundations/generation-and-acceptance/",
    "to": "/evaluation-hitl/responsibility-and-hitl/",
    "disposition": "簡素化",
    "fragments": {}
  },
  {
    "from": "/foundations/glossary/",
    "to": "/reference/",
    "disposition": "他ページへ統合",
    "fragments": {
      "reference": "/reference/"
    }
  },
  {
    "from": "/foundations/",
    "to": "/sitemap/#choose-domain",
    "disposition": "廃止",
    "fragments": {
      "toc-ai設計": "/sitemap/#choose-domain",
      "toc-entry-foundations/answer-scope": "/foundations/answer-scope/",
      "toc-entry-foundations/applicability-and-delegation": "/foundations/applicability-and-delegation/",
      "toc-entry-foundations/guardrail-models": "/foundations/guardrail-models/",
      "toc-entry-foundations/layered-hallucination-controls": "/foundations/layered-hallucination-controls/",
      "toc-数学": "/sitemap/#choose-domain",
      "toc-entry-foundations/attention-efficiency": "/foundations/attention-information-flow/#former-attention-efficiency",
      "toc-entry-foundations/attention-information-flow": "/foundations/attention-information-flow/",
      "toc-entry-foundations/compute-optimal-scaling": "/foundations/compute-optimal-scaling/",
      "toc-entry-foundations/conditional-probability": "/foundations/conditional-probability/",
      "toc-entry-foundations/diffusion-language-models": "/foundations/diffusion-language-models/",
      "toc-entry-foundations/in-context-learning": "/foundations/in-context-learning/",
      "toc-entry-foundations/language-model-loss": "/foundations/language-model-loss/",
      "toc-entry-foundations/mechanistic-interpretability": "/foundations/mechanistic-interpretability/",
      "toc-entry-foundations/mixture-of-experts": "/foundations/mixture-of-experts/",
      "toc-entry-foundations/neural-symbolic-proof": "/foundations/neural-symbolic-proof/",
      "toc-entry-foundations/policy-gradient-learning": "/foundations/policy-gradient-learning/",
      "toc-entry-foundations/preference-learning-dpo": "/foundations/preference-learning-dpo/",
      "toc-entry-foundations/speculative-decoding": "/foundations/speculative-decoding/",
      "toc-entry-foundations/state-space-sequence-models": "/foundations/state-space-sequence-models/",
      "toc-entry-foundations/temperature-design": "/foundations/conditional-probability/#former-temperature-design",
      "toc-entry-foundations/test-time-compute-allocation": "/foundations/test-time-compute-allocation/",
      "toc-entry-foundations/transformer-computational-limits": "/foundations/transformer-computational-limits/",
      "toc-entry-foundations/verifiable-reward-reasoning": "/foundations/verifiable-reward-reasoning/",
      "toc-ai理論": "/sitemap/#choose-domain",
      "toc-entry-foundations/hallucination-mechanisms": "/foundations/hallucination-mechanisms/"
    }
  },
  {
    "from": "/knowledge-context/",
    "to": "/system-design/#knowledge-context",
    "disposition": "廃止",
    "fragments": {
      "toc-ai設計": "/system-design/#knowledge-context",
      "toc-entry-knowledge-context/human-and-ai-documentation": "/knowledge-context/human-and-ai-documentation/",
      "toc-entry-knowledge-context/instruction-knowledge-evidence": "/knowledge-context/prompt-structure/#former-instruction-knowledge-evidence",
      "toc-entry-knowledge-context/prompt-failure-modes": "/knowledge-context/prompt-failure-modes/",
      "toc-entry-knowledge-context/prompt-structure": "/knowledge-context/prompt-structure/",
      "toc-entry-knowledge-context/qa-behavior-constraints": "/knowledge-context/qa-behavior-constraints/",
      "toc-entry-knowledge-context/qa-operations": "/knowledge-context/qa-operations/"
    }
  },
  {
    "from": "/overview/",
    "to": "/ai/",
    "disposition": "簡素化",
    "fragments": {}
  },
  {
    "from": "/practices/ai-adoption-and-effective-use/",
    "to": "/dx/#practice-adoption",
    "disposition": "簡素化",
    "fragments": {}
  },
  {
    "from": "/practices/ai-education-principles/",
    "to": "/practices/adoption-governance/#former-education-and-capability",
    "disposition": "簡素化",
    "fragments": {}
  },
  {
    "from": "/practices/ai-generation-and-work-completion/",
    "to": "/foundations/ai-business-design/evaluating-business-efficiency/",
    "disposition": "簡素化",
    "fragments": {}
  },
  {
    "from": "/practices/",
    "to": "/dx/#practice-adoption",
    "disposition": "他ページへ統合",
    "fragments": {
      "adoption-questions-heading": "/dx/#practice-adoption",
      "toc-導入-教育-定着": "/dx/#practice-adoption",
      "toc-entry-practices/adoption-governance": "/practices/adoption-governance/",
      "toc-entry-practices/education-and-capability": "/practices/adoption-governance/#former-education-and-capability",
      "toc-entry-essays/ai-case-sharing-and-judgment": "/essays/ai-case-sharing-and-judgment/",
      "toc-プロンプト-ナレッジ運用": "/dx/#practice-adoption",
      "toc-entry-knowledge-context/prompt-structure": "/knowledge-context/prompt-structure/",
      "toc-entry-knowledge-context/prompt-failure-modes": "/knowledge-context/prompt-failure-modes/",
      "toc-entry-knowledge-context/qa-operations": "/knowledge-context/qa-operations/",
      "toc-entry-knowledge-context/context-before-model-performance": "/knowledge-context/context-before-model-performance/",
      "toc-entry-knowledge-context/human-and-ai-documentation": "/knowledge-context/human-and-ai-documentation/",
      "toc-開発-保守": "/dx/#practice-adoption",
      "toc-entry-software-engineering/development-workflow": "/software-engineering/development-workflow/",
      "toc-entry-software-engineering/code-maintenance-context": "/software-engineering/code-maintenance-context/",
      "toc-entry-software-engineering/multi-ai-orchestration": "/software-engineering/multi-ai-orchestration/",
      "toc-entry-essays/it-strategy-and-not-building": "/essays/it-strategy-and-not-building/",
      "toc-評価-ヒューマンレビュー": "/dx/#practice-adoption",
      "toc-entry-evaluation-hitl/datasets-and-regression": "/evaluation-hitl/qa-evaluation/#former-datasets-and-regression",
      "toc-entry-evaluation-hitl/responsibility-and-hitl": "/evaluation-hitl/responsibility-and-hitl/"
    }
  },
  {
    "from": "/practices/transferring-ai-practices/",
    "to": "/essays/ai-case-sharing-and-judgment/",
    "disposition": "簡素化",
    "fragments": {}
  },
  {
    "from": "/practices/transferring-practices/",
    "to": "/essays/ai-case-sharing-and-judgment/",
    "disposition": "簡素化",
    "fragments": {}
  },
  {
    "from": "/retired/obsolete/",
    "to": "/retired/#archive-group-obsolete",
    "disposition": "廃止",
    "fragments": {
      "archive-group-obsolete": "/retired/#archive-group-obsolete",
      "archive-category-考察": "/retired/#obsolete-archive-category-考察",
      "archive-entry-essays/ai-career-market": "/retired/#archive-entry-essays/ai-career-market",
      "archive-entry-essays/ai-roles-beyond-fde": "/retired/#archive-entry-essays/ai-roles-beyond-fde"
    }
  },
  {
    "from": "/retired/obsolete-cases/",
    "to": "/retired/#archive-group-obsolete-cases",
    "disposition": "廃止",
    "fragments": {
      "archive-group-obsolete-cases": "/retired/#archive-group-obsolete-cases",
      "archive-category-実践事例": "/retired/#obsolete-cases-archive-category-実践事例",
      "archive-entry-cases/system-understanding": "/retired/#archive-entry-cases/system-understanding"
    }
  },
  {
    "from": "/retired/retired/",
    "to": "/retired/#archive-group-retired",
    "disposition": "廃止",
    "fragments": {
      "archive-group-retired": "/retired/#archive-group-retired",
      "archive-category-AI": "/retired/#retired-archive-category-AI",
      "archive-entry-software-engineering/ai-technical-investigation-design": "/retired/#archive-entry-software-engineering/ai-technical-investigation-design",
      "archive-entry-software-engineering/engineering-judgment-in-ai-code-review": "/retired/#archive-entry-software-engineering/engineering-judgment-in-ai-code-review",
      "archive-entry-software-engineering/code-generation-boundaries": "/retired/#archive-entry-software-engineering/code-generation-boundaries",
      "archive-entry-software-engineering/ai-driven-development": "/retired/#archive-entry-software-engineering/ai-driven-development",
      "archive-entry-architecture/agents-tools-and-workflows": "/retired/#archive-entry-architecture/agents-tools-and-workflows",
      "archive-entry-software-engineering/ai-design-assistance": "/retired/#archive-entry-software-engineering/ai-design-assistance",
      "archive-entry-evaluation-hitl/human-review-capability": "/retired/#archive-entry-evaluation-hitl/human-review-capability",
      "archive-entry-foundations/llm-as-probabilistic-model": "/retired/#archive-entry-foundations/llm-as-probabilistic-model",
      "archive-category-DX": "/retired/#retired-archive-category-DX",
      "archive-entry-evaluation-hitl/customer-support-qa-poc": "/retired/#archive-entry-evaluation-hitl/customer-support-qa-poc",
      "archive-entry-practices/transferring-practices": "/retired/#archive-entry-practices/transferring-practices",
      "archive-entry-practices/transferring-ai-practices": "/retired/#archive-entry-practices/transferring-ai-practices",
      "archive-entry-practices/ai-education-principles": "/retired/#archive-entry-practices/ai-education-principles",
      "archive-entry-foundations/generation-and-acceptance": "/retired/#archive-entry-foundations/generation-and-acceptance",
      "archive-entry-software-engineering/code-generation-and-work-design": "/retired/#archive-entry-software-engineering/code-generation-and-work-design",
      "archive-entry-practices/ai-adoption-and-effective-use": "/retired/#archive-entry-practices/ai-adoption-and-effective-use",
      "archive-category-実践事例": "/retired/#retired-archive-category-実践事例",
      "archive-entry-cases/ai-technical-investigation/investigation-principles": "/retired/#archive-entry-cases/ai-technical-investigation/investigation-principles",
      "archive-category-考察": "/retired/#retired-archive-category-考察",
      "archive-entry-essays/ai-use-and-operation": "/retired/#archive-entry-essays/ai-use-and-operation",
      "archive-entry-essays/dx-and-value": "/retired/#archive-entry-essays/dx-and-value",
      "archive-entry-essays/what-not-to-build-with-ai": "/retired/#archive-entry-essays/what-not-to-build-with-ai",
      "archive-entry-cases/understanding-systems-as-capability": "/retired/#archive-entry-cases/understanding-systems-as-capability",
      "archive-entry-essays/model-competition-and-ecosystems": "/retired/#archive-entry-essays/model-competition-and-ecosystems"
    }
  },
  {
    "from": "/search/",
    "to": "/?search=1",
    "disposition": "簡素化",
    "fragments": {}
  },
  {
    "from": "/series/",
    "to": "/dx/#dx-series-heading",
    "disposition": "簡素化",
    "fragments": {}
  },
  {
    "from": "/software-engineering/ai-driven-development/",
    "to": "/software-engineering/development-workflow/",
    "disposition": "簡素化",
    "fragments": {}
  },
  {
    "from": "/software-engineering/ai-technical-investigation-design/",
    "to": "/cases/ai-technical-investigation/",
    "disposition": "簡素化",
    "fragments": {}
  },
  {
    "from": "/software-engineering/code-generation-and-work-design/",
    "to": "/software-engineering/development-workflow/",
    "disposition": "簡素化",
    "fragments": {}
  },
  {
    "from": "/software-engineering/code-generation-boundaries/",
    "to": "/software-engineering/development-workflow/",
    "disposition": "簡素化",
    "fragments": {}
  },
  {
    "from": "/software-engineering/",
    "to": "/system-design/#development",
    "disposition": "廃止",
    "fragments": {
      "toc-ai設計": "/system-design/#development",
      "toc-entry-software-engineering/code-maintenance-context": "/software-engineering/code-maintenance-context/",
      "toc-entry-software-engineering/development-workflow": "/software-engineering/development-workflow/",
      "toc-entry-software-engineering/multi-ai-orchestration": "/software-engineering/multi-ai-orchestration/",
      "toc-ai理論": "/system-design/#development",
      "toc-entry-software-engineering/code-generation-models": "/software-engineering/code-generation-models/"
    }
  },
  {
    "from": "/start-here/",
    "to": "/about/",
    "disposition": "簡素化",
    "fragments": {}
  },
  {
    "from": "/updates/",
    "to": "/",
    "disposition": "簡素化",
    "fragments": {}
  }
];
export const compatibilityFor = id => compatibilityUrls.find(record => record.from === `/${id.replace(/^\/+|\/+$/g, "")}/`);
export function compatibilityDestination(record, current) {
  let fragment; try { fragment = decodeURIComponent(current.hash.slice(1)); } catch { fragment = ""; }
  const target = new URL(record.fragments[fragment] || record.to, current.origin);
  for (const key of new Set(current.searchParams.keys())) if (!target.searchParams.has(key)) for (const value of current.searchParams.getAll(key)) target.searchParams.append(key,value);
  if (!record.fragments[fragment] && !target.hash) target.hash = current.hash;
  return target;
}
export function resolveCompatibilityHref(href) {
  const source = new URL(href, 'https://rosarium-tech.com');
  if (source.origin !== 'https://rosarium-tech.com') return href;
  const record = compatibilityUrls.find(record => record.from === source.pathname);
  if (!record) return href;
  const target = compatibilityDestination(record, source);
  return target.pathname+target.search+target.hash;
}
