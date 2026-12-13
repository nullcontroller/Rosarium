
export type CaseNodeKind =
  "human" | "ai" | "knowledge" | "system" | "decision" | "feedback";
export interface SupportExplanation {
  connections?: Record<string, string>;
  format: "flow" | "comparison" | "table" | "decision";
  panels?: { title: string; nodeIds: string[]; outcomes?: { condition: string; result: string }[]; branches?: { from: string; condition: string; nodeIds: string[] }[] }[];
  columns?: string[];
  records?: string[][];
  checks?: { question: string; yes: string; no: string; yesCondition: string; noCondition: string }[];
  outcomes?: { condition: string; result: string }[];
  note: string;
  scope: string;
}
export interface CaseDiagramModel {
  explanation?: SupportExplanation;
  title: string;
  intro?: string;
  description: string;
  nodes: {
    id: string;
    label: string;
    mobileLabel?: string;
    diagramLabel?: string;
    kind: CaseNodeKind;
    description: string;
  }[];
  layouts?: Record<
    "mobile" | "desktop",
    {
      width: number;
      height: number;
      nodes: Record<string, { x: number; y: number; w: number; h: number }>;
      edges: Record<string, { path: string; x?: number; y?: number; bridges?: {x: number; y: number}[] }>;
    }
  >;
  rows?: string[][];
  edges?: {
    from: string;
    to: string;
    label: string;
    mobileLabel?: string;
    dashed?: boolean;
  }[];
  groups?: { title: string; ids: string[] }[];
  messages?: { from: string; to: string; label: string; dashed: boolean }[];
}
// Reader-facing explanations; overview and chapter diagrams serve different reading questions.
export const caseDiagrams: Record<string, CaseDiagramModel> = {
  "maintenance-documentation-debt": {
    "title": "AIは候補を提示し、人間が変更を判断する",
    "intro": "今回は現在のコードを正本として仕様書を照合しました。コードだけでは決まらない部分は人間が判断し、最終修正も人間が行います。",
    "description": "リポジトリ内のMarkdown仕様書・現在のコード・関連情報をCopilotが横断調査します。人間が問題候補とコードを確認し、コードで決まる部分は実装に合わせます。意図や方針などコードだけでは決まらない部分は人間が判断し、変更前後を確認して最終修正します。",
    "nodes": [
        {
            "id": "docs",
            "label": "仕様書群",
            "kind": "knowledge",
            "description": "Pythonで単一文書に統合する案は長大化のため採用せず、分割されたMarkdown仕様書をリポジトリに配置して参照させました。誤字・古い説明・コマンド例の誤り・矛盾を調査しました。"
        },
        {
            "id": "code",
            "label": "現在のコード",
            "kind": "system",
            "description": "今回の照合では現在のコードを正本としました。コードで確認できる挙動を基準に仕様書を修正し、意図や方針などコードだけでは決まらない部分は人間が判断しました。"
        },
        {
            "id": "context",
            "label": "関連情報",
            "kind": "knowledge",
            "description": "関連仕様や設計上の意味を確認するための情報です。コードだけでは決まらない内容を人間が判断する際に参照します。"
        },
        {
            "id": "investigate",
            "label": "AIによる横断調査",
            "kind": "ai",
            "description": "GitHub Copilotで仕様書全体を横断レビューし、現在のコードと照合しました。問題候補・根拠・修正候補を提示し、最終仕様は決定しません。"
        },
        {
            "id": "issue",
            "label": "問題候補",
            "kind": "ai",
            "description": "誤字・古い説明・コマンド例の誤り・矛盾などの問題候補です。人間が検出結果とコードを確認します。"
        },
        {
            "id": "evidence",
            "label": "関連根拠",
            "kind": "knowledge",
            "description": "関連仕様・現在の実装など、指摘の根拠を提示します。人間が妥当性を確認します。"
        },
        {
            "id": "proposal",
            "label": "修正候補",
            "kind": "ai",
            "description": "AIが提示する修正案です。そのまま反映せず、人間がコードとの整合と記述の妥当性を確認します。"
        },
        {
            "id": "validation",
            "label": "人間による確認",
            "kind": "human",
            "description": "AIの検出結果と現在のコードを確認し、実装で決まる部分と人間の判断が必要な部分を分けます。"
        },
        {
            "id": "compare",
            "label": "変更前・変更後の比較",
            "kind": "human",
            "description": "修正前後を比較し、現在のコードの挙動を正しく説明しているか、他仕様との矛盾が残らないかを確認します。"
        },
        {
            "id": "change",
            "label": "変更する",
            "kind": "decision",
            "description": "根拠と変更前後を確認し、人間が修正を採用する判断です。"
        },
        {
            "id": "retain",
            "label": "現状維持",
            "kind": "decision",
            "description": "人間の確認で変更が不要と判断した場合に、AIの提案を採用しない経路です。対象外環境の古い説明を残すという意味ではありません。"
        },
        {
            "id": "research",
            "label": "追加調査",
            "kind": "decision",
            "description": "根拠が足りない場合は決定を保留して調査へ戻す経路です。この図は判断の構造を示し、実施件数を示すものではありません。"
        },
        {
            "id": "decision",
            "label": "人間の仕様判断",
            "kind": "human",
            "description": "コードで決まる部分はその挙動を基準にし、意図・業務上の判断・将来方針などコードだけでは決まらない部分は人間が最終判断します。"
        },
        {
            "id": "reflect",
            "label": "人間が仕様書へ反映",
            "kind": "human",
            "description": "人間自身が、採用した内容を仕様書へ修正・反映しました。現状維持では記述を変更せず、追加調査では決定を保留します。自動反映は採用しませんでした。"
        }
    ],
    "edges": [
        {
            "to": "investigate",
            "label": "仕様書を参照",
            "dashed": false,
            "from": "docs"
        },
        {
            "to": "investigate",
            "label": "実装を照合",
            "dashed": false,
            "from": "code"
        },
        {
            "to": "investigate",
            "label": "関連根拠を参照",
            "dashed": false,
            "from": "context"
        },
        {
            "to": "issue",
            "label": "問題候補を提示",
            "dashed": false,
            "from": "investigate"
        },
        {
            "to": "evidence",
            "label": "関連根拠を提示",
            "dashed": false,
            "from": "investigate"
        },
        {
            "to": "proposal",
            "label": "修正候補を提示",
            "dashed": false,
            "from": "investigate"
        },
        {
            "to": "validation",
            "label": "指摘内容を確認",
            "dashed": false,
            "from": "issue"
        },
        {
            "to": "validation",
            "label": "根拠を確認",
            "dashed": false,
            "from": "evidence"
        },
        {
            "to": "validation",
            "label": "修正案を確認",
            "dashed": false,
            "from": "proposal"
        },
        {
            "to": "compare",
            "label": "確認済み案を比較",
            "dashed": false,
            "from": "validation"
        },
        {
            "to": "change",
            "label": "変更が必要",
            "dashed": false,
            "from": "compare"
        },
        {
            "to": "retain",
            "label": "変更は不要",
            "dashed": false,
            "from": "compare"
        },
        {
            "to": "research",
            "label": "判断根拠が不足",
            "dashed": false,
            "from": "compare"
        },
        {
            "to": "decision",
            "label": "変更案の採否判断",
            "dashed": false,
            "from": "change"
        },
        {
            "to": "decision",
            "label": "現状維持の判断",
            "dashed": false,
            "from": "retain"
        },
        {
            "to": "investigate",
            "label": "不足根拠を再調査",
            "dashed": false,
            "from": "research"
        },
        {
            "to": "reflect",
            "label": "採用内容を反映",
            "dashed": false,
            "from": "decision"
        }
    ],
    "layouts": {
        "mobile": {
            "width": 320,
            "height": 1320,
            "nodes": {
                "docs": {
                    "x": 12,
                    "y": 20,
                    "w": 132,
                    "h": 88
                },
                "code": {
                    "x": 176,
                    "y": 20,
                    "w": 132,
                    "h": 88
                },
                "context": {
                    "x": 94,
                    "y": 130,
                    "w": 132,
                    "h": 88
                },
                "investigate": {
                    "x": 94,
                    "y": 250,
                    "w": 132,
                    "h": 88
                },
                "issue": {
                    "x": 12,
                    "y": 370,
                    "w": 132,
                    "h": 88
                },
                "evidence": {
                    "x": 176,
                    "y": 370,
                    "w": 132,
                    "h": 88
                },
                "proposal": {
                    "x": 94,
                    "y": 480,
                    "w": 132,
                    "h": 88
                },
                "validation": {
                    "x": 94,
                    "y": 610,
                    "w": 132,
                    "h": 88
                },
                "compare": {
                    "x": 94,
                    "y": 730,
                    "w": 132,
                    "h": 88
                },
                "change": {
                    "x": 12,
                    "y": 860,
                    "w": 132,
                    "h": 88
                },
                "retain": {
                    "x": 176,
                    "y": 860,
                    "w": 132,
                    "h": 88
                },
                "research": {
                    "x": 94,
                    "y": 970,
                    "w": 132,
                    "h": 88
                },
                "decision": {
                    "x": 94,
                    "y": 1090,
                    "w": 132,
                    "h": 88
                },
                "reflect": {
                    "x": 94,
                    "y": 1210,
                    "w": 132,
                    "h": 88
                }
            },
            "edges": {
                "docs:investigate": {
                    "path": "M78.0 108H78V236H160.0V250"
                },
                "code:investigate": {
                    "path": "M242.0 108H242V236H160.0V250"
                },
                "context:investigate": {
                    "path": "M160.0 218V236H160.0V250"
                },
                "investigate:issue": {
                    "path": "M160.0 338V356H78.0V370"
                },
                "investigate:evidence": {
                    "path": "M160.0 338V356H242.0V370"
                },
                "investigate:proposal": {
                    "path": "M160.0 338V466H160.0V480"
                },
                "issue:validation": {
                    "path": "M78.0 458H78V596H160.0V610"
                },
                "evidence:validation": {
                    "path": "M242.0 458H242V596H160.0V610"
                },
                "proposal:validation": {
                    "path": "M160.0 568V596H160.0V610"
                },
                "validation:compare": {
                    "path": "M160.0 698V716H160.0V730"
                },
                "compare:change": {
                    "path": "M160.0 818V846H78.0V860"
                },
                "compare:retain": {
                    "path": "M160.0 818V846H242.0V860"
                },
                "compare:research": {
                    "path": "M160.0 818H6V956H160.0V970"
                },
                "change:decision": {
                    "path": "M78.0 948H78V1076H160.0V1090"
                },
                "retain:decision": {
                    "path": "M242.0 948H242V1076H160.0V1090"
                },
                "research:investigate": {
                    "path": "M226 1014.0H318V294.0H226"
                },
                "decision:reflect": {
                    "path": "M160.0 1178V1196H160.0V1210"
                }
            }
        },
        "desktop": {
            "width": 926,
            "height": 652,
            "nodes": {
                "docs": {
                    "x": 18,
                    "y": 20,
                    "w": 140,
                    "h": 82
                },
                "code": {
                    "x": 18,
                    "y": 120,
                    "w": 140,
                    "h": 82
                },
                "context": {
                    "x": 18,
                    "y": 220,
                    "w": 140,
                    "h": 82
                },
                "investigate": {
                    "x": 198,
                    "y": 120,
                    "w": 140,
                    "h": 82
                },
                "issue": {
                    "x": 378,
                    "y": 20,
                    "w": 140,
                    "h": 82
                },
                "evidence": {
                    "x": 378,
                    "y": 120,
                    "w": 140,
                    "h": 82
                },
                "proposal": {
                    "x": 378,
                    "y": 220,
                    "w": 140,
                    "h": 82
                },
                "validation": {
                    "x": 558,
                    "y": 120,
                    "w": 140,
                    "h": 82
                },
                "compare": {
                    "x": 738,
                    "y": 120,
                    "w": 140,
                    "h": 82
                },
                "change": {
                    "x": 738,
                    "y": 350,
                    "w": 140,
                    "h": 82
                },
                "retain": {
                    "x": 738,
                    "y": 450,
                    "w": 140,
                    "h": 82
                },
                "research": {
                    "x": 738,
                    "y": 550,
                    "w": 140,
                    "h": 82
                },
                "decision": {
                    "x": 378,
                    "y": 400,
                    "w": 140,
                    "h": 82
                },
                "reflect": {
                    "x": 18,
                    "y": 400,
                    "w": 140,
                    "h": 82
                }
            },
            "edges": {
                "docs:investigate": {
                    "path": "M158 61.0H178.0V161.0H198"
                },
                "code:investigate": {
                    "path": "M158 161.0H178.0V161.0H198"
                },
                "context:investigate": {
                    "path": "M158 261.0H178.0V161.0H198"
                },
                "investigate:issue": {
                    "path": "M338 161.0H358.0V61.0H378"
                },
                "investigate:evidence": {
                    "path": "M338 161.0H358.0V161.0H378"
                },
                "investigate:proposal": {
                    "path": "M338 161.0H358.0V261.0H378"
                },
                "issue:validation": {
                    "path": "M518 61.0H538.0V161.0H558"
                },
                "evidence:validation": {
                    "path": "M518 161.0H538.0V161.0H558"
                },
                "proposal:validation": {
                    "path": "M518 261.0H538.0V161.0H558"
                },
                "validation:compare": {
                    "path": "M698 161.0H718.0V161.0H738"
                },
                "compare:change": {
                    "path": "M808.0 202V320H898V391.0H878"
                },
                "compare:retain": {
                    "path": "M808.0 202V320H718V491.0H738"
                },
                "compare:research": {
                    "path": "M808.0 202V320H910V591.0H878"
                },
                "change:decision": {
                    "path": "M738 391.0H628.0V441.0H518"
                },
                "retain:decision": {
                    "path": "M738 491.0H628.0V441.0H518"
                },
                "research:investigate": {
                    "path": "M878 591.0H902V8H268V120"
                },
                "decision:reflect": {
                    "path": "M378 441.0H268.0V441.0H158"
                }
            }
        }
    }
},
  "legacy-process-structure": {
    title: "開始条件の違いと、共通する処理を分ける",
    description:
      "ユースケースごとに、前処理・共通処理・出力と条件分岐を追います。特定機能の実コードを示す図ではなく、復元した関係の確認方法です。",
    nodes: [
      {
        id: "start",
        label: "起動方法・開始条件",
        kind: "human",
        description:
          "利用する機能や起動方法ごとに、処理が始まる条件を確認しました。一つの巨大な図へまとめず、利用場面ごとに流れを分ける起点にしました。",
      },
      {
        id: "before",
        label: "条件ごとの前処理",
        kind: "system",
        description:
          "起動方法によって異なる前処理を、共通処理から切り分けました。同じ処理に入る前の違いを残し、開始条件によって動作が変わる箇所を追えるようにしました。",
      },
      {
        id: "core",
        label: "共通のコア処理",
        kind: "system",
        description:
          "共通して呼ばれる処理の順序と、渡される値・返される値をコードから調べました。個々のクラスの説明を、実際に動く順序へつなぐためです。",
      },
      {
        id: "branch",
        label: "分岐・例外の確認",
        kind: "decision",
        description:
          "条件によって変わる呼出し先や例外処理を確認しました。コードから復元した流れを人が確認し、通常の順序だけでは見えない変更影響も調べられる形にしました。",
      },
      {
        id: "output",
        label: "出力と変更影響",
        kind: "knowledge",
        description:
          "前処理・共通処理から出力までを分け、どの変更がどの結果へ影響するかを追えるようにしました。その場限りの説明ではなく、後の仕様変更に合わせて更新する情報として残しました。",
      },
    ],
    rows: [["start"], ["before"], ["core"], ["branch"], ["output"]],
    edges: [
      {
        from: "start",
        to: "before",
        label: "開始条件に対応",
      },
      {
        from: "before",
        to: "core",
        label: "共通処理を呼出す",
      },
      {
        from: "core",
        to: "branch",
        label: "処理条件を確認",
      },
      {
        from: "branch",
        to: "output",
        label: "分岐後の結果",
      },
    ],
  },
  "maintenance-password-flow": {
    title: "保存と利用では、値の状態が変わる",
    description: "暗号化して保存し、利用時に読み出して復号します。",
    nodes: [
      {
        id: "input",
        label: "平文パスワード",
        kind: "system",
        description:
          "設定したパスワードは、保存前には平文の状態です。暗号方式の変更ではAPIだけでなく、この値が保存・利用されるまでの流れを調べ、失敗後の影響を確認しました。",
      },
      {
        id: "encrypt",
        label: "暗号化",
        kind: "system",
        description:
          "平文を暗号化してから保存します。新しい暗号化APIは失敗を返すため、戻り値を確認し、不正な状態で後続へ進ませない処理を検討しました。",
      },
      {
        id: "store",
        label: "保存",
        kind: "knowledge",
        description:
          "暗号化した値をレジストリへ保存します。暗号化の成功と保存の成功を分けて考え、保存失敗や後の値の欠落・破損も調査対象にしました。",
      },
      {
        id: "read",
        label: "読出し",
        kind: "knowledge",
        description:
          "利用時は、保存した暗号化済みの値を読み出します。起動時だけでなく特定機能や外部連携の前にも呼ばれるため、読出し位置と値の利用先をコードで確認しました。",
      },
      {
        id: "decrypt",
        label: "復号",
        kind: "system",
        description:
          "読み出した暗号化済みの値を復号します。失敗した値を平文パスワードとして使わないよう、APIの戻り値と後続処理の停止位置を検討しました。",
      },
      {
        id: "use",
        label: "外部処理で利用",
        kind: "system",
        description:
          "復号した値を必要とする外部処理へ渡します。不正な値を使えば誤った処理や課金につながるリスクがあるため、安全に利用できない場合は停止する方針にしました。これは事故の発生実績を示すものではありません。",
      },
    ],
    rows: [["input"], ["encrypt"], ["store"], ["read"], ["decrypt"], ["use"]],
    edges: [
      {
        to: "encrypt",
        label: "平文を暗号化",
        from: "input",
      },
      {
        to: "store",
        label: "暗号化済みの値",
        from: "encrypt",
      },
      {
        to: "read",
        label: "保存値を読出す",
        from: "store",
      },
      {
        to: "decrypt",
        label: "取得した暗号文",
        from: "read",
      },
      {
        to: "use",
        label: "復号した値",
        from: "decrypt",
      },
    ],
  },
  "maintenance-error-points": {
    title: "暗号化・保存・読出し・復号・利用の各段階で異常を確認する",
    description: "平文から外部処理での利用までを追い、各段階の異常と後続への影響を分けて確認します。異常の表示は検討したリスクです。",
    nodes: [
      {
        id: "plain",
        label: "平文パスワード",
        diagramLabel: "平文パスワード",
        kind: "system",
        description:
          "保存するパスワードを起点に、暗号化・保存・読出し・復号・利用を追いました。どの時点で値が不正になったかによって後続の影響が異なるため、失敗を一括で扱いませんでした。",
      },
      {
        id: "encrypt",
        label: "暗号化",
        diagramLabel: "①暗号化\n異常：API失敗",
        kind: "system",
        description:
          "暗号化APIが失敗を返す条件を確認しました。正常な保存処理を大きく変えるのではなく、失敗した結果を保存や後続処理へ渡さないことを検討しました。",
      },
      {
        id: "store",
        label: "保存",
        diagramLabel: "②レジストリへ保存\n異常：保存失敗",
        kind: "knowledge",
        description:
          "暗号化済みの値を保存できない場合を確認しました。暗号化処理そのものの失敗と区別し、どこで異常を検出するかを整理しました。",
      },
      {
        id: "read",
        label: "読出し",
        diagramLabel: "③レジストリから読出し\n異常：欠落・破損\n読出し失敗",
        kind: "knowledge",
        description:
          "保存値の欠落・破損・読出し失敗を区別しました。保存場所だけで対応を決めず、読み出した値がその後どこで使われるかまで調べました。",
      },
      {
        id: "decrypt",
        label: "復号",
        diagramLabel: "④復号\n異常：API失敗",
        kind: "system",
        description:
          "復号APIの失敗と、その後の値の扱いを確認しました。正常性を確かめられない場合は、外部処理へ進ませない停止位置を検討しました。",
      },
      {
        id: "use",
        label: "外部処理で利用",
        diagramLabel: "⑤外部処理で利用\n異常：不正な値を利用",
        kind: "system",
        description:
          "不正な値が外部連携で使われると、誤った処理や課金へつながるリスクがあります。実際に発生した事故の記録ではなく、変更前に後続への影響を検討したものです。",
      },
    ],
    rows: [["plain"], ["encrypt"], ["store"], ["read"], ["decrypt"], ["use"]],
    edges: [
      {
        from: "plain",
        to: "encrypt",
        label: "平文を渡す",
      },
      {
        from: "encrypt",
        to: "store",
        label: "暗号化に成功",
      },
      {
        from: "store",
        to: "read",
        label: "保存値を参照",
      },
      {
        from: "read",
        to: "decrypt",
        label: "読出しに成功",
      },
      {
        from: "decrypt",
        to: "use",
        label: "復号に成功",
      },
    ],
  },
  "maintenance-data-criticality": {
  "title": "保存場所が同じでも、影響で扱いを分ける",
  "description": "資格情報とUI設定では復旧の条件が異なります。",
  "nodes": [
    {
      "id": "registry",
      "label": "レジストリ情報",
      "kind": "knowledge",
      "description": "レジストリには資格情報とUIの設定など、用途の異なる値があります。同じ保存場所でも影響は同じではないため、値が使われる先を基準に対応を分けました。"
    },
    {
      "id": "password",
      "label": "暗号化パスワード",
      "kind": "knowledge",
      "description": "暗号化パスワードは外部システムとの連携に使います。不正な値を推測で補って進めることはできないため、安全性を優先して停止・復旧方法を検討しました。"
    },
    {
      "id": "ui",
      "label": "UIの表示位置",
      "kind": "system",
      "description": "例えば、UIの表示位置など、失われてもシステムの主要機能に影響しない情報については、暗号化パスワードと同じ理由で処理を停止する必要はない。"
    },
    {
      "id": "stop",
      "label": "異常時は処理停止",
      "kind": "decision",
      "description": "資格情報の正常性を確認できない場合は処理を止めます。利用者には再インストールを案内し、OSやユーザープロファイルまでアプリケーションで修復する範囲には広げませんでした。"
    },
    {
      "id": "reset",
      "label": "主要機能への影響は小さい",
      "kind": "feedback",
      "description": "保存情報の重要度と後続処理への影響に応じて、異常時の扱いを分けることとした。"
    }
  ],
  "rows": [
    [
      "registry"
    ],
    [
      "password",
      "ui"
    ],
    [
      "stop",
      "reset"
    ]
  ],
  "edges": [
    {
      "from": "registry",
      "to": "password",
      "label": "重要度：高（資格情報）"
    },
    {
      "from": "registry",
      "to": "ui",
      "label": "重要度：低（表示設定）"
    },
    {
      "from": "password",
      "to": "stop",
      "label": "安全に利用不可"
    },
    {
      "from": "ui",
      "to": "reset",
      "label": "主要機能への影響が小さい"
    }
  ]
},
  "maintenance-call-timings": {
    title: "呼出し箇所だけでなく、利用するタイミングを見る",
    description: "起動・機能実行・設定変更を区別して調べます。",
    nodes: [
      {
        id: "startup",
        label: "起動・機能実行",
        kind: "system",
        description:
          "起動時だけでなく、特定機能の実行や外部連携の前にも値が読み出されます。APIの呼出し箇所と、その後の処理まで調べて異常を検出する位置を確認しました。",
      },
      {
        id: "setting",
        label: "設定変更",
        kind: "human",
        description:
          "設定変更時には、変更した値を暗号化して保存します。利用時の読出し・復号とは呼出しの目的が異なるため、両者の経路を区別して調べました。",
      },
      {
        id: "read",
        label: "読出し",
        kind: "knowledge",
        description:
          "利用する値をレジストリから読み出す処理を確認しました。値がない場合や読出し失敗を含め、復号と外部連携へどう渡るかを追いました。",
      },
      {
        id: "encrypt",
        label: "暗号化・保存",
        kind: "system",
        description:
          "設定変更に伴う暗号化APIとレジストリへの保存を確認しました。正常処理を維持しながら、失敗を検出して危険な後続処理を止める位置を検討しました。",
      },
      {
        id: "decrypt",
        label: "復号",
        kind: "system",
        description:
          "読み出した暗号化済みの値を復号する処理です。失敗した値を利用しないよう、戻り値と外部連携までの処理を照合しました。",
      },
      {
        id: "external",
        label: "外部連携",
        kind: "system",
        description:
          "復号した値が外部処理で使われるまでを確認しました。コードの呼出し箇所だけでなく値の用途を追い、誤った値で進ませない停止条件へつなげました。",
      },
    ],
    rows: [
      ["startup", "setting"],
      ["read", "encrypt"],
      ["decrypt"],
      ["external"],
    ],
    edges: [
      {
        from: "startup",
        to: "read",
        label: "起動時に読出す",
      },
      {
        from: "setting",
        to: "encrypt",
        label: "設定値を暗号化",
      },
      {
        from: "read",
        to: "decrypt",
        label: "取得した暗号文",
      },
      {
        from: "decrypt",
        to: "external",
        label: "復号した値",
      },
    ],
  },
  "maintenance-policy-choice": {
  "title": "安全性と保守の制約から、方針を決める",
  "description": "AIは比較材料を整理し、採否と承認は人間が担います。",
  "nodes": [
    {
      "id": "premise",
      "label": "人が前提を決める",
      "kind": "human",
      "description": "発生頻度、工数、安全性、正常動作への影響、保守性、アプリケーションの責務を前提として整理しました。暗号方式の変更が目的であり、正常処理の全面刷新には広げない基準を先に置きました。"
    },
    {
      "id": "options",
      "label": "選択肢を整理",
      "kind": "ai",
      "description": "これらの前提をGPTへ与え、設計上の選択肢とトレードオフを整理した。"
    },
    {
      "id": "compare",
      "label": "安全性・工数を比較",
      "kind": "decision",
      "description": "個別の自動修復を増やす案と、安全に停止させる案を比較しました。低頻度の異常に対して修復処理を増やすと、検証・保守の対象も増えることを考慮しました。"
    },
    {
      "id": "choice",
      "label": "人が方針を決める",
      "kind": "human",
      "description": "人が安全性・工数・保守性を比較し、不正な資格情報で処理を進めない方針を選びました。AIは比較材料を整理する役割であり、採否をAIの回答へ委ねませんでした。"
    },
    {
      "id": "approve",
      "label": "上司・組織が確認",
      "kind": "decision",
      "description": "上司のレビューを受け、組織の設計方針として確認しました。その方針を前提に、正常動作を維持しながら必要な停止処理をコードのどこへ入れるか調べました。"
    }
  ],
  "rows": [
    [
      "premise"
    ],
    [
      "options"
    ],
    [
      "compare"
    ],
    [
      "choice"
    ],
    [
      "approve"
    ]
  ],
  "edges": [
    {
      "from": "premise",
      "to": "options",
      "label": "制約から案を比較"
    },
    {
      "from": "options",
      "to": "compare",
      "label": "復旧案を評価"
    },
    {
      "from": "compare",
      "to": "choice",
      "label": "停止方式を選択"
    },
    {
      "from": "choice",
      "to": "approve",
      "label": "方針をレビュー"
    }
  ]
},
  "maintenance-code-investigation": {
    title: "方針を、最小限の変更箇所へ落とす",
    description: "コード候補と実運用の条件を照合します。",
    nodes: [
      {
        id: "policy",
        label: "決めた方針",
        kind: "knowledge",
        description:
          "安全に止める条件と、アプリケーションが担う範囲を確認した方針です。調査対象を暗号方式の変更に絞り、OS側の修復や関係のない改修へ広げない基準にしました。",
      },
      {
        id: "search",
        label: "コード探索",
        kind: "ai",
        description:
          "GitHub Copilotで暗号化・復号、保存・読出し、値の利用先を意味から探索しました。文字列の一致だけでなく、呼出し関係と変更影響の候補を調べました。",
      },
      {
        id: "check",
        label: "人が確認",
        kind: "human",
        description:
          "AIが挙げた箇所について、前後の処理、到達条件、実行順序、値の用途を人が確認しました。コード上で問題に見えても実運用で影響するとは限らないため、候補のまま採用しませんでした。",
      },
      {
        id: "scope",
        label: "変更対象を絞る",
        kind: "decision",
        description:
          "前段の処理や運用条件で問題を回避できている箇所と、今回対応すべき箇所を区別しました。AIの指摘を全部取り込まず、目的に関係する影響があるかで絞りました。",
      },
      {
        id: "implement",
        label: "修正方法を決める",
        kind: "system",
        description:
          "APIの戻り値を確認し、必要な位置で後続処理を停止する方法を具体化しました。正常系への変更は最小限にし、利用者への復旧案内と責務分界を先に確認した方針へ合わせました。",
      },
    ],
    rows: [["policy"], ["search"], ["check"], ["scope"], ["implement"]],
    edges: [
      {
        from: "policy",
        to: "search",
        label: "方針からコード探索",
      },
      {
        from: "search",
        to: "check",
        label: "候補箇所を確認",
      },
      {
        from: "check",
        to: "scope",
        label: "実影響を確認",
      },
      {
        from: "scope",
        to: "implement",
        label: "変更箇所を確定",
      },
    ],
  },
  "maintenance-change-scope": {
    title: "AIの指摘を、改修対象にするか確かめる",
    description: "前後処理と運用条件から影響を判断します。",
    nodes: [
      {
        id: "candidate",
        label: "AIの指摘",
        kind: "ai",
        description:
          "AIの指摘は、関連コードと変更影響の調査候補として扱いました。設計上の粗さがあっても実際の問題とは限らないため、そのまま改修対象にはしませんでした。",
      },
      {
        id: "check",
        label: "人が条件を確認",
        kind: "human",
        description:
          "到達条件、前後の処理、値の用途、実行順序、運用条件を人が調べました。今回の変更によって実際に影響が生じるかを判断するための確認です。",
      },
      {
        id: "problem",
        label: "問題あり",
        kind: "decision",
        description:
          "今回の変更に関係する影響が、実運用で生じると確認した場合です。必要なエラー処理や停止条件を、改修対象に含める判断へつなぎました。",
      },
      {
        id: "safe",
        label: "問題なし",
        kind: "decision",
        description:
          "前段の処理や運用条件によって、実際には問題にならない場合です。コードの見た目だけで問題と決めず、今回の修正範囲から外す判断につなぎました。",
      },
      {
        id: "include",
        label: "改修する",
        kind: "system",
        description:
          "確認した必要箇所へ対応を追加しました。正常系を維持し、不正な値で進ませないことを基準に、変更範囲を限定しました。",
      },
      {
        id: "exclude",
        label: "対象から外す",
        kind: "system",
        description:
          "今回の目的に関係しない整理や改修は対象から外しました。AIが改善案を提示できることと、この変更で採用すべきことを分けました。",
      },
    ],
    rows: [
      ["candidate"],
      ["check"],
      ["problem", "safe"],
      ["include", "exclude"],
    ],
    edges: [
      {
        from: "candidate",
        to: "check",
        label: "実処理を確認",
      },
      {
        from: "check",
        to: "problem",
        label: "運用上の問題あり",
      },
      {
        from: "check",
        to: "safe",
        label: "運用上の問題なし",
      },
      {
        from: "problem",
        to: "include",
        label: "今回の変更に含む",
      },
      {
        from: "safe",
        to: "exclude",
        label: "今回の変更から除外",
      },
    ],
  },
  "maintenance-specification-review": {
    title: "分散した情報を、仕様書でレビューする",
    description: "前提・判断・コード上の事実を合わせます。",
    nodes: [
      {
        id: "inputs",
        label: "確認した調査結果",
        kind: "knowledge",
        description:
          "保守の前提、GPTとの検討、承認した方針、コード調査、人が確認した事実を集めました。別々の場所にある情報を、同じ項目でレビューできる形にするためです。",
      },
      {
        id: "document",
        label: "文書に整理",
        kind: "ai",
        description:
          "Microsoft 365 Copilotへ確認した材料と採用する実現方法を渡し、Excel仕様書へ集約しました。AIに整形させても、その表が正しい仕様であるとは扱いませんでした。",
      },
      {
        id: "excel",
        label: "Excel仕様書",
        kind: "knowledge",
        description:
          "現行・変更後の正常系と異常系、停止条件、変更範囲、判断理由、試験観点を整理しました。処理順序や読出し・復号のタイミングも確認できる形にし、認識の違いを見つける材料にしました。",
      },
      {
        id: "review",
        label: "人がレビュー",
        kind: "human",
        description:
          "コード上の事実、設計方針、承認した内容との整合を人が確認しました。認識違いがあれば表の一行だけを直すのではなく、現行コードと処理全体へ戻って確認しました。",
      },
    ],
    rows: [["inputs"], ["document"], ["excel"], ["review"]],
    edges: [
      {
        from: "inputs",
        to: "document",
        label: "検討結果を整理",
      },
      {
        from: "document",
        to: "excel",
        label: "Excel仕様書化",
      },
      {
        from: "excel",
        to: "review",
        label: "コードと整合確認",
      },
    ],
  },
  "maintenance-reviewed-handoff": {
  "title": "プロンプトをそのまま渡し、生成されたPlantUMLを検証する",
  "description": "中間プロンプトはそのままGPTへ渡し、生成されたPlantUMLを人間が実コードと照合します。確認済みの内容をExcel仕様書へ反映し、レビューとサブ審議を経ます。",
  "nodes": [
    {
      "id": "code",
      "label": "現在の仕様を調査・整理",
      "kind": "ai",
      "description": "GitHub Copilotには、処理やモジュール、関数間の呼出し関係、レジストリの保存・読出し箇所、暗号化・復号APIの呼出し位置、正常系と異常系の分岐、エラー発生後の停止位置、外部システムとの連携位置をコードから整理させた。"
    },
    {
      "id": "prompt",
      "label": "PlantUML生成用プロンプトを作成",
      "kind": "ai",
      "description": "最初に、GitHub Copilotへ関連するコードを参照させ、現在の処理構造を整理するためのプロンプトを作成させた。"
    },
    {
      "id": "unchanged",
      "label": "プロンプトをそのままGPTへ渡す",
      "kind": "ai",
      "description": "例えば、GitHub Copilotに作成させたPlantUML生成用のプロンプトは、そのまま次の工程で利用した。"
    },
    {
      "id": "structure",
      "label": "GPTがPlantUMLを生成",
      "kind": "ai",
      "description": "次に、GitHub Copilotが作成したプロンプトをGPTへ渡し、現在の仕様をPlantUMLとして表現した。"
    },
    {
      "id": "verify",
      "label": "人間が実コードと照合",
      "kind": "human",
      "description": "GPTが生成したPlantUMLについては、自分が実際のコードと照合した。"
    },
    {
      "id": "deliver",
      "label": "確認済みPlantUMLを渡す",
      "kind": "knowledge",
      "description": "確認済みのPlantUMLをMicrosoft 365 Copilotへ渡し、Excel仕様書を修正させた。"
    },
    {
      "id": "excel",
      "label": "Excel仕様書へ反映",
      "kind": "ai",
      "description": "Microsoft 365 Copilotには、PlantUMLを基に、処理順序、レジストリ読出しと復号のタイミング、関数間の呼出し関係、正常系と異常系の分岐条件、エラー発生後の停止位置、外部システムとの連携条件などをExcelへ反映させた。"
    },
    {
      "id": "review",
      "label": "人間が仕様書をレビュー",
      "kind": "human",
      "description": "修正後のExcelは再度自分でレビューし、コード、PlantUML、設計方針との整合性を確認した。"
    },
    {
      "id": "approve",
      "label": "サブ審議で仕様承認",
      "kind": "decision",
      "description": "Excelの修正と自分によるレビューを終えた後、最終成果物についてサブ審議を実施した。\nその結果、作成した仕様について承認を得た。"
    }
  ],
  "edges": [
    {
      "from": "code",
      "to": "prompt",
      "label": "コード上の現在仕様を整理"
    },
    {
      "from": "prompt",
      "to": "unchanged",
      "label": "生成用プロンプトを作成"
    },
    {
      "from": "unchanged",
      "to": "structure",
      "label": "プロンプトをそのまま入力"
    },
    {
      "from": "structure",
      "to": "verify",
      "label": "生成PlantUMLを照合"
    },
    {
      "from": "verify",
      "to": "deliver",
      "label": "実コードと確認済み"
    },
    {
      "from": "deliver",
      "to": "excel",
      "label": "Microsoft 365 Copilotへ渡す"
    },
    {
      "from": "excel",
      "to": "review",
      "label": "修正後のExcelを確認"
    },
    {
      "from": "review",
      "to": "approve",
      "label": "最終成果物を審議"
    }
  ]
},
  "maintenance-implementation-cycle": {
  "title": "関数ごとに、生成・レビュー・試験を進める",
  "description": "実装コードとUTコードを生成し、人間がレビュー・単体テスト実施・結果評価を担当した。",
  "nodes": [
    {
      "id": "whole",
      "label": "全体像を共有",
      "kind": "knowledge",
      "description": "承認済み仕様と、処理全体の構造・関数間の関係・必要なUI情報をGitHub Copilotへ共有しました。関数だけを切り出すと入力の前提や後続への影響が抜けやすいためです。"
    },
    {
      "id": "function",
      "label": "対象関数を確認",
      "kind": "human",
      "description": "対象関数の役割と追加するエラー条件を確認しました。正常動作を維持し、関係のない名前変更や依存関係の変更へ広げない基準を置きました。"
    },
    {
      "id": "generate",
      "label": "実装・UTコード生成",
      "kind": "ai",
      "description": "GitHub Copilotを活用し、関数単位で実装コードとUTコードを作成した。"
    },
    {
      "id": "review",
      "label": "レビュー・単体テスト評価",
      "kind": "human",
      "description": "人間がコードをレビューし、単体テストを実施して結果を評価した。"
    },
    {
      "id": "next",
      "label": "次の関数へ",
      "kind": "system",
      "description": "確認した関数から次の対象関数へ進めました。対象が残っていれば同じ確認を繰り返し、生成したコードの採否と期待結果の判断は人に残しました。"
    }
  ],
  "edges": [
    {
      "from": "whole",
      "to": "function",
      "label": "対象関数を選択"
    },
    {
      "from": "function",
      "to": "generate",
      "label": "修正内容を指示"
    },
    {
      "from": "generate",
      "to": "review",
      "label": "生成コードを確認"
    },
    {
      "from": "review",
      "to": "next",
      "label": "関数ごとの確認を終える"
    }
  ],
  "groups": [
    {
      "title": "内製：GitHub Copilot",
      "ids": [
        "generate"
      ]
    },
    {
      "title": "内製：人間",
      "ids": [
        "whole",
        "function",
        "review",
        "next"
      ]
    }
  ]
},
  "maintenance-delivery-flow": {
  "title": "要件定義から単体テスト評価まで内製し、評価工程を委託",
  "description": "要件定義8人日。GPTで制約条件・要件・方針を検討し、GitHub Copilotでコード調査と実装・UTコード生成、Microsoft 365 CopilotでExcel仕様書作成を行った。人間が設計判断、レビュー、承認、単体テストの実施・結果評価を担い、外部委託は評価工程のみに限定した。",
  "nodes": [
    {
      "id": "premise",
      "label": "前提設定・論点整理",
      "kind": "human",
      "description": "そこでまず、人間側で今回の保守における前提を定めた。"
    },
    {
      "id": "policy",
      "label": "設計方針の検討",
      "kind": "ai",
      "description": "これらの前提をGPTへ与え、設計上の選択肢とトレードオフを整理した。"
    },
    {
      "id": "policyApproval",
      "label": "上司レビュー・方針承認",
      "kind": "decision",
      "description": "GPTとの対話によって選択肢とトレードオフを整理した後、上司へ方針レビューを行った。"
    },
    {
      "id": "investigate",
      "label": "コード調査・実現方法の具体化",
      "kind": "ai",
      "description": "そこでGitHub Copilotを利用し、既存コードを参照しながら実現方法を具体化した。"
    },
    {
      "id": "document",
      "label": "Excel仕様書作成",
      "kind": "ai",
      "description": "そこでMicrosoft 365 Copilotを利用し、これまでに整理した内容を既存のExcel仕様書形式へ反映した。"
    },
    {
      "id": "review",
      "label": "現行仕様との照合・レビュー",
      "kind": "human",
      "description": "さらに、この誤りをコードと照合する過程で、自分自身も現行仕様を一部誤って理解していたことが分かった。"
    },
    {
      "id": "correct",
      "label": "必要に応じた仕様書修正",
      "kind": "ai",
      "description": "確認済みのPlantUMLをMicrosoft 365 Copilotへ渡し、Excel仕様書を修正させた。\n修正後のExcelは再度自分でレビューし、コード、PlantUML、設計方針との整合性を確認した。"
    },
    {
      "id": "approve",
      "label": "サブ審議・仕様承認",
      "kind": "decision",
      "description": "Excelの修正と自分によるレビューを終えた後、最終成果物についてサブ審議を実施した。\nその結果、作成した仕様について承認を得た。"
    },
    {
      "id": "implement",
      "label": "実装・UTコード生成",
      "kind": "ai",
      "description": "仕様承認後、GitHub Copilotを活用して実装コードとUTコードを作成した。"
    },
    {
      "id": "test",
      "label": "単体テスト実施・結果評価",
      "kind": "human",
      "description": "人間がコードをレビューし、単体テストの実施と結果の評価を完了した。"
    },
    {
      "id": "externalEvaluation",
      "label": "評価工程のみを外部委託",
      "kind": "feedback",
      "description": "外部委託先は評価工程のみを担当した。内製した単体テスト評価とは別の工程である。"
    }
  ],
  "edges": [
    {
      "from": "premise",
      "to": "policy",
      "label": "前提から選択肢を整理"
    },
    {
      "from": "policy",
      "to": "policyApproval",
      "label": "判断理由もレビュー"
    },
    {
      "from": "policyApproval",
      "to": "investigate",
      "label": "承認された方針を具体化"
    },
    {
      "from": "investigate",
      "to": "document",
      "label": "検討結果を仕様書化"
    },
    {
      "from": "document",
      "to": "review",
      "label": "実コードと仕様を照合"
    },
    {
      "from": "review",
      "to": "correct",
      "label": "認識の相違あり"
    },
    {
      "from": "correct",
      "to": "review",
      "label": "修正後の仕様書を再確認"
    },
    {
      "from": "review",
      "to": "approve",
      "label": "整合を確認し審議へ"
    },
    {
      "from": "approve",
      "to": "implement",
      "label": "仕様承認後に実装開始"
    },
    {
      "from": "implement",
      "to": "test",
      "label": "変更した関数を確認"
    },
    {
      "from": "test",
      "to": "externalEvaluation",
      "label": "委託範囲を限定",
      "dashed": true
    }
  ],
  "groups": [
    {
      "title": "内製：GPT",
      "ids": [
        "premise",
        "policy"
      ]
    },
    {
      "title": "内製：GitHub Copilot",
      "ids": [
        "investigate",
        "implement"
      ]
    },
    {
      "title": "内製：Microsoft 365 Copilot",
      "ids": [
        "document",
        "correct"
      ]
    },
    {
      "title": "内製：人間",
      "ids": [
        "policyApproval",
        "review",
        "approve",
        "test"
      ]
    },
    {
      "title": "外部委託",
      "ids": [
        "externalEvaluation"
      ]
    }
  ]
},
  "legacy-ui-internals": {
    title: "ユースケースごとの内部処理を分析する",
    description: "ユースケースを起点に、関連する構成要素、呼出し、条件分岐、処理結果を確認します。",
    nodes: [
      {
        id: "ui",
        label: "ユースケース",
        kind: "human",
        description:
          "利用者が画面で行う操作と、表示される内容を確認しました。内部のクラス名だけでは利用者の質問に答えにくいため、画面から見た動作を調査の起点にしました。",
      },
      {
        id: "call",
        label: "呼出し",
        kind: "system",
        description:
          "画面操作から、どのイベント・関数・クラスへ処理が渡るかをコードで追いました。UIと内部処理を結び付け、操作に関する質問から必要な仕様へ到達できるようにしました。",
      },
      {
        id: "process",
        label: "内部処理",
        kind: "system",
        description:
          "呼び出された先の処理順序と条件分岐を確認しました。UI中心の仕様書では不足していた内部ルールを実装から復元し、操作と結果の対応へつなぎました。",
      },
      {
        id: "result",
        label: "実動作",
        kind: "decision",
        description:
          "コードから読み取った内容を実際のソフトウェアの動作と照合しました。AIの説明をそのまま確定せず、人が確認した操作・処理・結果の対応を仕様情報へ組み込みました。",
      },
    ],
    rows: [["ui"], ["call"], ["process"], ["result"]],
    edges: [
      {
        from: "ui",
        to: "call",
        label: "操作から呼出し",
      },
      {
        from: "call",
        to: "process",
        label: "対象処理を実行",
      },
      {
        from: "process",
        to: "result",
        label: "実行結果を照合",
      },
    ],
  },
  "legacy-information-views": {
    title: "同じ確認済み仕様を、用途に合う表現へ",
    description: "人が俯瞰する情報と、AIが検索する情報を分けます。",
    nodes: [
      {
        id: "facts",
        label: "確認した現行仕様",
        kind: "knowledge",
        description:
          "コード、UI、実動作、既存資料、担当者の知識を照合した情報を起点にしました。古い仕様書やAIの推測だけを、そのまま現行仕様として扱わないためです。",
      },
      {
        id: "human",
        label: "人向けの図",
        kind: "human",
        description:
          "人が全体像を理解できるよう、処理の流れと関係を図に整理しました。仕様確認や保守時に、順序と影響範囲を俯瞰するために使いました。",
      },
      {
        id: "ai",
        label: "AI向けの文書",
        kind: "knowledge",
        description:
          "AIが質問に必要な情報を検索できるよう、条件・例外・詳細をMarkdown中心に整理しました。人向けの図とは用途を分けますが、別々の仕様を作るのではなく同じ確認済み情報を使いました。",
      },
      {
        id: "judge",
        label: "人の変更判断",
        kind: "decision",
        description:
          "背景や制約、現在の状況を踏まえ、変更するか・どの方針を採るかは人が判断しました。AIには判断材料を探させ、最終決定を自動化しない責任分担を維持しました。",
      },
      {
        id: "qa",
        label: "QAで情報を探す",
        kind: "ai",
        description:
          "質問に関係する確認済み仕様情報を検索し、回答の根拠へ戻れるようにしました。AIの回答だけで確定せず、仕様確認・QA・継続保守で調査結果を再利用するための構成です。",
      },
    ],
    rows: [["facts"], ["human", "ai"], ["judge", "qa"]],
    edges: [
      {
        from: "facts",
        to: "human",
        label: "図で構造を整理",
      },
      {
        from: "facts",
        to: "ai",
        label: "文書へ構造化",
      },
      {
        from: "human",
        to: "judge",
        label: "変更影響を確認",
      },
      {
        from: "ai",
        to: "qa",
        label: "根拠文書を検索",
      },
    ],
  },
  "support-overview": {
    "title": "顧客の問い合わせから、回答または有人対応へ",
    "description": "顧客の入力を、追加質問・検索・根拠付き回答へ渡し、回答できない条件では担当者へ移す機能のつながりを示します。",
    "nodes": [
      {
        "id": "customer",
        "label": "顧客が問い合わせる",
        "kind": "human",
        "description": "顧客はWebのQA画面から、困っている内容を自然な言葉で入力します。"
      },
      {
        "id": "questions",
        "label": "生成AIが不足情報を質問する",
        "kind": "ai",
        "description": "問い合わせだけでは不明な対象機種・利用環境・エラー表示・版数を追加質問し、顧客の回答を集めます。"
      },
      {
        "id": "target",
        "label": "QAシステムが対象機種を特定する",
        "kind": "system",
        "description": "機種・環境・エラー・版数を確認して保持します。不足条件を質問しても解消できなければ自動回答を止めます。"
      },
      {
        "id": "search",
        "label": "検索機能が適合する文書を取得する",
        "kind": "knowledge",
        "description": "判定A：対象機種・利用環境・対応版数で検索対象を絞り、その範囲でベクトル検索します。"
      },
      {
        "id": "answer",
        "label": "生成AIが根拠から回答案を作る",
        "kind": "ai",
        "description": "取得文書を参照するRAGで、根拠に基づく回答案を生成します。"
      },
      {
        "id": "decision",
        "label": "QAシステムが回答可能か判定する",
        "kind": "decision",
        "description": "判定B：回答項目の自動回答可否・適用条件・専門判断条件を確認し、許可された場合だけ顧客へ返します。"
      }
    ],
    "explanation": {
      connections: {"customer:questions":"問い合わせ内容を受け取る","questions:target":"追加回答から対象を確認","target:search":"機種・版・利用環境で絞込み","search:answer":"適合する根拠文書を取得","answer:decision":"回答案と根拠を判定"},
      "format": "flow",
      "panels": [
        {
          "title": "問い合わせから回答判定まで",
          "nodeIds": [
            "customer",
            "questions",
            "target",
            "search",
            "answer",
            "decision"
          ],
          "outcomes": [
            {
              "condition": "回答条件を満たす",
              "result": "QAシステムが顧客へ回答する"
            },
            {
              "condition": "根拠不足・原因未特定・条件不一致・専門判断が必要",
              "result": "サポート担当者へ引き継ぐ"
            }
          ]
        }
      ],
      "note": "判定Aは検索前の対象適格性、判定Bは回答前の許可を確認します。文書があることや生成AIの自信だけでは回答を確定しません。",
      "scope": "業務要求に対応する機能の構成と、処理のつながりを示します。"
    }
  },
  "support-executive-summary": {
  "title": "業務分析から、検証・設計改善・継続管理へ",
  "description": "企画部の相談から業務分析と初期PoCへ進み、目標未達の原因を分析して検索方式を改善しました。再検証の後に運用保守を設計・実装しました。",
  "nodes": [
    {
      "id": "requirements",
      "label": "業務要件を決める",
      "kind": "human",
      "description": "企画部の要求とCS部の業務を分析し、自動化対象と人間に残す判断を定めました。"
    },
    {
      "id": "system-requirements",
      "label": "システム要件を定義",
      "kind": "human",
      "description": "業務要件を受付・条件取得・根拠検索・回答・停止・有人引継ぎの必要な振る舞いへ具体化しました。改善後の検索方式が完成していた段階ではありません。"
    },
    {
      "id": "first",
      "label": "第1回PoC",
      "kind": "system",
      "description": "製品文書を検索して回答する初期方式を検証しました。"
    },
    {
      "id": "missed",
      "label": "目標未達：72％",
      "kind": "decision",
      "description": "自動回答可と評価された割合72％で目標を達成できず、検索条件の課題を分析しました。"
    },
    {
      "id": "analysis",
      "label": "原因分析",
      "kind": "human",
      "description": "意味が近い情報と、製品・版数・利用環境へ適用できる根拠を区別しました。"
    },
    {
      "id": "metadata",
      "label": "メタデータ設計",
      "kind": "knowledge",
      "description": "CS部の根拠選択条件を節単位の検索対象制御へ変換しました。"
    },
    {
      "id": "second",
      "label": "第2回PoC：96％",
      "kind": "system",
      "description": "検索対象制御による改善効果をPoCで確認しました。"
    },
    {
      "id": "operations",
      "label": "運用保守設計",
      "kind": "human",
      "description": "候補生成、確認・承認、差分更新と整合した反映を設計しました。運用開始の実績とは区別します。"
    }
  ],
  "explanation": {
    "format": "flow",
    "panels": [
      {
        "title": "業務要件と初期検証",
        "nodeIds": [
          "requirements",
          "system-requirements",
          "first",
          "missed"
        ]
      },
      {
        "title": "原因分析と設計改善",
        "nodeIds": [
          "analysis",
          "metadata"
        ]
      },
      {
        "title": "再検証と継続利用の設計",
        "nodeIds": [
          "second",
          "operations"
        ]
      }
    ],
    "connections": {
      "first:missed": "初期方式を評価",
      "missed:analysis": "目標未達の原因を調べる",
      "analysis:metadata": "適用条件を検索へ反映",
      "metadata:second": "改善方式を再評価",
      "second:operations": "品質を維持する管理へ",
      "requirements:system-requirements": "必要な機能と品質へ具体化",
      "system-requirements:first": "初期方式を選び検証"
    },
    "note": "自動回答してよい問い合わせへの回答をCS部が評価した結果です。実運用での業務工数は未測定です。",
    "scope": "相談→業務要件→第1回PoC→原因分析→検索設計→第2回PoC→運用保守設計"
  }
},

  "support-why-ai": {
    "title": "業務要求から必要機能を導き、技術方式を選ぶ",
    "description": "顧客の自己解決と専門対応への集中という与えられた要求を、必要機能・採用方式・採用理由へ対応付けます。",
    "nodes": [],
    "explanation": {
      "format": "table",
      "columns": [
        "必要な機能",
        "採用する方式",
        "採用理由"
      ],
      "records": [
        [
          "不足情報の聞き取り",
          "生成AIによる追加質問",
          "顧客の回答に応じて質問を変え、検索に必要な条件を集める。"
        ],
        [
          "回答根拠の取得",
          "既存文書のベクトル検索",
          "分散した仕様書・FAQ・障害情報から、問い合わせに関連する情報を探す。"
        ],
        [
          "根拠に基づく回答",
          "検索結果を参照する回答生成（RAG）",
          "社内の製品情報を根拠として与え、生成AIの内部知識だけに依存しない。"
        ],
        [
          "専門判断と例外対応",
          "サポート担当者への引継ぎ",
          "自動回答できない問い合わせでも、専門的な調査と判断を続ける。"
        ]
      ],
      "note": "生成AIは追加質問、ベクトル検索は関連文書の取得、RAGは取得文書に基づく回答生成を担います。専門判断は人間へ残します。",
      "scope": "業務要求から初期構想の機能と方式を選び、具体的な判定方式はPoCの評価を受けて改善しました。"
    }
  },
  "support-responsibility-boundary": {
    "title": "初期構想におけるAI・QAシステム・人間の分担",
    "description": "定型問い合わせの自動回答と、人間による専門判断・個別調査の役割を分けます。",
    "nodes": [],
    "explanation": {
      "format": "table",
      "columns": [
        "構成要素",
        "担う機能・用途",
        "初期構想での位置付け"
      ],
      "records": [
        [
          "AI・QAシステム",
          "不足情報の追加質問、関連文書のベクトル検索、RAGによる根拠付き回答生成。",
          "定型回答を担い、自動回答できない場合は担当者へ引き継ぐ。"
        ],
        [
          "サポート担当者",
          "取得文書の適用可否と回答候補の妥当性の判断、追加調査・必要な部門への確認、顧客への回答。",
          "問い合わせと確認済み情報を受け取り、未解決事項から調査を続ける。"
        ],
        [
          "製品仕様書・FAQ・障害情報",
          "QAシステムが検索する回答根拠。",
          "生成AIの内部知識だけに回答を任せず、参照する資料として登録する。"
        ]
      ],
      "note": "初期構想で責任分担を定め、判定方式をPoCで評価して改善しました。",
      "scope": "第1回PoC前の要件と役割分担を示します。"
    }
  },
  "support-poc-evaluation": {
  "title": "第1回PoCで見つかった適用条件の課題を分析する",
  "description": "自動回答可と評価された割合72％を確認し、関連性と適用可能性を分けて分析します。",
  "nodes": [
    {
      "id": "test",
      "label": "検索品質を評価する",
      "kind": "feedback",
      "description": "第04章と同じ第1回PoCで、検索対象の絞込み前の方式を評価しました。"
    },
    {
      "id": "failure",
      "label": "別製品向けの文書を取得する",
      "kind": "feedback",
      "description": "自動回答可と評価された割合72％を確認。意味が近くても、製品・版数・環境が異なる文書は適用できません。"
    },
    {
      "id": "cause",
      "label": "適用条件の管理不足を捉える",
      "kind": "decision",
      "description": "類似度やプロンプトだけでなく、検索用データとその属性管理を見直します。"
    },
    {
      "id": "decision",
      "label": "RAG管理基盤を新規構築する",
      "kind": "decision",
      "description": "原本管理・RAG向けデータ管理・顧客向けQAの責務を分けます。"
    }
  ],
  "explanation": {
      connections: {"test:failure":"対象外文書の取得を確認","failure:cause":"製品・版・環境との不適合を分析","cause:decision":"属性と原本の管理を再設計"},
    "format": "flow",
    "panels": [
      {
        "title": "初回評価から管理基盤の再設計へ",
        "nodeIds": [
          "test",
          "failure",
          "cause",
          "decision"
        ]
      }
    ],
    "note": "CS部が回答を評価し、問い合わせに適用できない根拠が含まれる問題を確認しました。",
    "scope": "自動回答してよい問い合わせへの回答をCS部が評価した結果です。"
  }
},

  "support-poc-checks": {
    "title": "第1回PoC：絞込み前の方式と自動回答可と評価された割合72％",
    "description": "逆質問・検索・回答生成を組み合わせた初期方式を評価し、自動回答可と評価された割合72％を確認しました。",
    "nodes": [],
    "explanation": {
      "format": "table",
      "columns": ["確認項目", "実現可能性を確認した内容"],
      "records": [
        ["逆質問", "問い合わせに不足している情報を生成AIが聞き返せるか。"],
        ["ベクトル検索", "問い合わせに関連する文書を検索・取得できるか。"],
        ["RAGによる回答生成", "取得した文書を根拠に、RAGで回答を生成できるか。"]
      ],
      "note": "問い合わせから不足情報を取得し、関連文書を検索して、取得文書に基づく回答を生成できるか確認します。",
      "scope": "メタデータ絞込み前の方式を評価し、自動回答可と評価された割合72％を確認した第1回PoCです。"
    }
  },
  "support-handoff-information": {
    "title": "担当者へ何を渡し、どこから対応を再開するか",
    "description": "担当者が問い合わせを最初から聞き直さず、未解決の確認と調査から再開するための情報を示します。",
    "nodes": [],
    "explanation": {
      "format": "table",
      "columns": [
        "渡す情報",
        "保持する内容",
        "担当者が再開する判断"
      ],
      "records": [
        [
          "問い合わせ内容",
          "顧客が最初に伝えた症状・依頼と、元の会話履歴。",
          "要約だけに依存せず、依頼の意図と確認の経緯を確認する。"
        ],
        [
          "追加質問の結果",
          "顧客の回答で確認した機種・版・接続方法・OSなどの環境、エラー表示。",
          "対象条件と、何を質問して得た情報かを確認する。"
        ],
        [
          "確認済み事項",
          "顧客から得られた事実、確認結果、実施済みの対処。",
          "同じ質問や操作を繰り返さず、次の確認へ進む。"
        ],
        [
          "AIの調査結果",
          "調べた内容、検索条件、特定できた事項とその根拠。",
          "どこまで調べたかを確認し、未確認の推測と区別する。"
        ],
        [
          "参照文書",
          "検索した仕様書・FAQ・障害情報。取得候補と採用・除外の理由。",
          "文書の対象適合性と根拠を確認する。候補の取得だけで事実と確定しない。"
        ],
        [
          "未解決事項",
          "原因を特定できなかった内容、未確認の条件、解消していない症状。",
          "追加調査・専門判断を行う起点を選ぶ。"
        ],
        [
          "引継ぎ理由",
          "根拠不足、原因未特定、専門判断の必要性など、自動回答を止めた理由。",
          "停止した地点から調査を再開する。"
        ]
      ],
      "note": "確認済みの事実、検索で得た候補、未確認情報を区別して保持します。AIの推測や要約を確認済みの事実へ置き換えません。",
      "scope": "引継ぎに必要な項目と、担当者が対応を再開するための情報を整理します。"
    }
  },
  "support-stopping-conditions": {
    "title": "三つの条件を満たす場合だけ自動回答する",
    "description": "各条件の「はい」は次の確認へ進むことを示し、「いいえ」は自動回答を中止して有人対応へ移ることを示します。",
    "nodes": [],
    "explanation": {
      "format": "decision",
      "checks": [
        { yesCondition: "必要な情報が充足", noCondition: "必要な情報が不足",
          "question": "必要な情報がそろっていますか？",
          "yes": "回答根拠を確認する。",
          "no": "確認した情報と未確認項目を保持し、担当者へ引き継ぐ。"
        },
        { yesCondition: "適合する回答根拠あり", noCondition: "適合する回答根拠なし",
          "question": "判定A：対象条件に適合する回答根拠がありますか？",
          "yes": "回答項目の許可と適用条件を確認する。",
          "no": "検索条件と根拠不足の理由を保持し、担当者へ引き継ぐ。"
        },
        { yesCondition: "自動回答条件を充足", noCondition: "条件不一致・専門判断が必要",
          "question": "判定B：自動回答が許可され、適用条件を満たし、専門判断が不要ですか？",
          "yes": "根拠に沿う回答だけを顧客へ提示する。",
          "no": "回答案を確定せず、回答不可・条件不一致・専門判断が必要な理由を担当者へ渡す。"
        }
      ],
      "outcomes": [
        {
          "condition": "すべて「はい」",
          "result": "QAシステムが自動回答する"
        },
        {
          "condition": "一つでも「いいえ」",
          "result": "必要情報を保持してサポート担当者へ引き継ぐ"
        }
      ],
      "note": "根拠と適用条件を確認できない場合は、自動回答を止めて有人対応へ引き継ぎます。",
      "scope": "根拠不足・原因未特定・専門判断を基本の停止条件とします。高影響・公開可否・矛盾も追加の設計条件です。"
    }
  },
  "support-rag-management": {
  "title": "原本・RAG管理・顧客向けQAの責務を分ける",
  "description": "RAG管理基盤の管理系データ経路と、顧客向けQAとの責務分担を示します。管理機能は実装済みですが、実運用は行っていません。",
  "nodes": [
    {
      "id": "source",
      "label": "既存：製品情報システム",
      "kind": "knowledge",
      "description": "原本文書と改訂を管理します。"
    },
    {
      "id": "curation",
      "label": "RAG管理：取込み・節分割・属性管理",
      "kind": "system",
      "description": "原文の節と対象製品・版数・利用環境を対応付ける設計です。"
    },
    {
      "id": "approval",
      "label": "担当者がレビュー・修正・承認",
      "kind": "human",
      "description": "生成AIの候補を原文と照合し、必要に応じて修正して確定します。"
    },
    {
      "id": "index",
      "label": "承認済み情報を検索DBへ反映",
      "kind": "knowledge",
      "description": "原本・節・確定した属性を対応付けた検索用データを生成する設計です。"
    },
    {
      "id": "qa",
      "label": "顧客向けQAが条件を指定して検索",
      "kind": "system",
      "description": "QAが、製品・版数・利用環境の条件に合う承認済みデータを検索する関係を示します。"
    }
  ],
  "explanation": {
      connections: {"source:curation":"原本文書を取り込む","curation:approval":"節と属性候補をレビュー","approval:index":"承認した情報だけを反映","index:qa":"対象条件で絞り込み・検索"},
    "format": "flow",
    "panels": [
      {
        "title": "管理系の設計から検索系へ",
        "nodeIds": [
          "source",
          "curation",
          "approval",
          "index",
          "qa"
        ]
      }
    ],
    "note": "生成AIによる候補出力と、担当者が内容を判断して確定する責任を分けます。",
    "scope": "原本管理・RAG向けデータ管理・顧客向けQAの責務分担を示します。"
  }
},
  "support-metadata-review": {
  "title": "AIの候補生成と人間の承認を分ける設計",
  "description": "候補を出す生成AIと、原文をレビューして内容を確定する担当者の責任分担です。",
  "nodes": [],
  "explanation": {
    "format": "table",
    "columns": [
      "段階",
      "担う主体",
      "設計・実装した責務"
    ],
    "records": [
      [
        "属性候補",
        "生成AI",
        "原文の節から製品・版数・環境の候補を出力する"
      ],
      [
        "レビュー・修正・承認",
        "担当者",
        "原文と候補を照合し、必要に応じて修正して確定する"
      ],
      [
        "検索DB反映",
        "RAG管理システム",
        "承認済み属性と原文の版を対応付け、検索用データへ反映する"
      ],
      [
        "文書改訂",
        "担当者・RAG管理システム",
        "変更した節と属性の整合を維持する設計"
      ]
    ],
    "note": "担当者の確認・承認後に、検索へ使う属性として有効にします。",
    "scope": "検索適合性の属性と回答許可の属性は別々に判断します。"
  }
},
  "support-knowledge-design": {
    "title": "対象機種で絞り込んでから、根拠文書を検索する",
    "description": "回答生成へ渡してよい文書の範囲を、意味検索より先に決める依存関係を示します。",
    "nodes": [
      {
        "id": "target",
        "label": "QAシステムが対象機種を特定する",
        "kind": "system",
        "description": "顧客の問い合わせと追加質問への回答から機種を確認します。未特定なら推測で検索範囲を決めません。"
      },
      {
        "id": "filter",
        "label": "検索機能が一致する文書へ絞り込む",
        "kind": "knowledge",
        "description": "判定A：対象機種・利用環境・対応版数のメタデータと照合し、適合文書だけを検索対象にします。"
      },
      {
        "id": "retrieve",
        "label": "対象文書から関連情報を検索する",
        "kind": "knowledge",
        "description": "制限した範囲の中でベクトル検索し、問い合わせに関連する根拠文書を取得します。"
      },
      {
        "id": "evidence",
        "label": "生成AIが取得文書を回答根拠にする",
        "kind": "ai",
        "description": "取得文書を参照するRAGで回答候補を生成します。顧客へ提示する前に、判定Bで回答項目の許可と適用条件を別途確認します。"
      }
    ],
    "explanation": {
      connections: {"target:filter":"機種・版・環境を検索条件へ","filter:retrieve":"適用できる文書に限定","retrieve:evidence":"取得文書を根拠として渡す"},
      "format": "flow",
      "panels": [
        {
          "title": "対象条件から回答根拠まで",
          "nodeIds": [
            "target",
            "filter",
            "retrieve",
            "evidence"
          ]
        }
      ],
      "note": "意味的に似ている文書でも、別機種の情報は適切な回答根拠とは限りません。類似度のしきい値を上げることと、属性で対象を制限することは別の手段です。",
      "scope": "対象機種・利用環境・対応版数の適格性を検索前に制御します。回答項目の自動回答許可は別に検証し、公開可否・有効期間は運用上の設計条件です。"
    }
  },
  "support-human-handoff": {
    "title": "AIの一次調査を引き継ぎ、担当者が専門調査から回答まで続ける",
    "description": "担当主体の交代と、引き継ぐ情報の流れを示します。矢印は情報を受け渡して次の対応へ進む意味です。",
    "nodes": [
      {
        "id": "input",
        "label": "顧客が問い合わせと回答を入力する",
        "kind": "human",
        "description": "元の質問、症状、追加質問への回答を受け付けます。"
      },
      {
        "id": "collect",
        "label": "QAシステムが情報収集・一次調査を行う",
        "kind": "system",
        "description": "追加質問の回答と検索結果を保持します。確認済みの事実、根拠文書の候補、未確認情報を区別します。"
      },
      {
        "id": "stop",
        "label": "QAシステムが自動回答を中止する",
        "kind": "decision",
        "description": "自動回答できない場合は、理由と確認済み情報を担当者へ渡す方針です。"
      },
      {
        "id": "transfer",
        "label": "QAシステムが調査結果を引き継ぐ",
        "kind": "system",
        "description": "問い合わせ、追加質問の結果、調査内容、参照文書、未解決事項、引継ぎ理由を渡します。"
      },
      {
        "id": "resume",
        "label": "担当者が未解決事項から専門調査を続ける",
        "kind": "human",
        "description": "参照文書を今回の根拠として使えるか、回答候補を顧客へ案内してよいか判断し、必要な追加調査を行います。"
      },
      {
        "id": "reply",
        "label": "サポート担当者が顧客へ回答する",
        "kind": "human",
        "description": "引継ぎ情報と専門調査の結果を踏まえ、顧客へ回答します。"
      }
    ],
    "explanation": {
      connections: {"input:collect":"問い合わせと追加情報を受け取る","collect:stop":"自動回答の条件を満たさない","stop:transfer":"停止理由・確認済み情報を保持","transfer:resume":"未確認事項と根拠を引き継ぐ","resume:reply":"専門調査の結果を回答"},
      "format": "flow",
      "panels": [
        {
          "title": "顧客の入力から、一次調査の引継ぎ・専門調査・回答へ",
          "nodeIds": [
            "input",
            "collect",
            "stop",
            "transfer",
            "resume",
            "reply"
          ]
        }
      ],
      "note": "担当者はAIの回答を承認するだけではなく、一次調査の続きを引き受けます。同じ質問や文書検索のやり直しを減らす設計です。",
      "scope": "確認済みの条件、参照文書、未解決事項を担当者へ渡す初期要件です。"
    }
  },
  "system-understanding": {
  "title": "全体から詳細へ分析し、確認した仕様を統合する",
  "description": "構造分析で全体から詳細へ役割を把握し、ユースケース分析で内部の振る舞いを追います。生成AIによる説明を人間がコード・動作と照合し、現行仕様として明文化して変更判断の材料へまとめます。",
  "nodes": [
    {
      "id": "overview",
      "label": "構造分析：全体を俯瞰",
      "kind": "human",
      "description": "フォルダ・ファイル・クラスの役割を整理し、構成要素の配置と役割を整理しました。名前から得た仮説は、実コードで確かめました。"
    },
    {
      "id": "detail",
      "label": "詳細の役割を分析",
      "kind": "system",
      "description": "主要なクラスやモジュールの役割、メソッド、依存関係を調べ、全体の位置関係に処理の意味を加えました。"
    },
    {
      "id": "usecase",
      "label": "ユースケース分析",
      "kind": "human",
      "description": "ユースケースを起点に、UI操作、呼出し、条件分岐、処理結果の対応を確認しました。起動方法による差分と共通処理も分けました。"
    },
    {
      "id": "verify",
      "label": "コードと動作を照合",
      "kind": "decision",
      "description": "生成AIが整理した説明や構造の仮説を、実コードとデバッグ実行の結果で人間が照合しました。AIの説明だけで仕様を確定しませんでした。"
    },
    {
      "id": "specification",
      "label": "現行仕様を明文化",
      "kind": "knowledge",
      "description": "確認した要素の役割、処理順序、条件、依存関係を、現行仕様として整理しました。人向けの図と検索用文書は、同じ仕様情報を異なる表現で扱いました。"
    },
    {
      "id": "decision",
      "label": "変更判断の材料へ",
      "kind": "human",
      "description": "仕様確認やQAで参照できる情報として残しました。変更の採否は、現在の状況を踏まえて人間が判断します。保守コスト削減や変更方針の採否は人間が判断しました。"
    }
  ],
  "rows": [
    [
      "overview"
    ],
    [
      "detail",
      "usecase"
    ],
    [
      "verify"
    ],
    [
      "specification"
    ],
    [
      "decision"
    ]
  ],
  "edges": [
    {
      "from": "overview",
      "to": "detail",
      "label": "調査する要素を特定"
    },
    {
      "from": "overview",
      "to": "usecase",
      "label": "確認する操作を選ぶ"
    },
    {
      "from": "detail",
      "to": "verify",
      "label": "役割と依存関係を照合"
    },
    {
      "from": "usecase",
      "to": "verify",
      "label": "操作と実行結果を照合"
    },
    {
      "from": "verify",
      "to": "specification",
      "label": "確認した仕様を整理"
    },
    {
      "from": "specification",
      "to": "decision",
      "label": "構造と根拠を参照"
    }
  ]
},
  "three-ai-maintenance": {
  "title": "要件定義から単体テスト評価まで内製し、評価工程を委託",
  "description": "要件定義8人日。GPTで制約条件・要件・方針を検討し、GitHub Copilotでコード調査と実装・UTコード生成、Microsoft 365 CopilotでExcel仕様書作成を行った。人間が設計判断、レビュー、承認、単体テストの実施・結果評価を担い、外部委託は評価工程のみに限定した。",
  "nodes": [
    {
      "id": "premise",
      "label": "前提・設計方針を整理",
      "kind": "human",
      "description": "そこでまず、人間側で今回の保守における前提を定めた。\nこれらの前提をGPTへ与え、設計上の選択肢とトレードオフを整理した。"
    },
    {
      "id": "policyApproval",
      "label": "上司が設計方針を承認",
      "kind": "decision",
      "description": "GPTとの対話によって選択肢とトレードオフを整理した後、上司へ方針レビューを行った。"
    },
    {
      "id": "code",
      "label": "コード調査・実現方法の具体化",
      "kind": "ai",
      "description": "そこでGitHub Copilotを利用し、既存コードを参照しながら実現方法を具体化した。"
    },
    {
      "id": "excel",
      "label": "Excel仕様書の作成・修正",
      "kind": "ai",
      "description": "そこでMicrosoft 365 Copilotを利用し、これまでに整理した内容を既存のExcel仕様書形式へ反映した。\n確認済みのPlantUMLをMicrosoft 365 Copilotへ渡し、Excel仕様書を修正させた。"
    },
    {
      "id": "review",
      "label": "人間がコード・仕様を照合",
      "kind": "human",
      "description": "修正後のExcelは再度自分でレビューし、コード、PlantUML、設計方針との整合性を確認した。"
    },
    {
      "id": "approve",
      "label": "サブ審議で仕様承認",
      "kind": "decision",
      "description": "Excelの修正と自分によるレビューを終えた後、最終成果物についてサブ審議を実施した。\nその結果、作成した仕様について承認を得た。"
    },
    {
      "id": "implement",
      "label": "実装・UTコード生成",
      "kind": "ai",
      "description": "仕様承認後、GitHub Copilotを活用して実装コードとUTコードを作成した。"
    },
    {
      "id": "test",
      "label": "単体テスト実施・結果評価",
      "kind": "human",
      "description": "人間がコードをレビューし、単体テストの実施と結果の評価を完了した。"
    },
    {
      "id": "externalEvaluation",
      "label": "評価工程のみを外部委託",
      "kind": "feedback",
      "description": "外部委託先は評価工程のみを担当した。内製した単体テスト評価とは別の工程である。"
    }
  ],
  "edges": [
    {
      "from": "premise",
      "to": "policyApproval",
      "label": "選択肢と判断理由を確認"
    },
    {
      "from": "policyApproval",
      "to": "code",
      "label": "承認方針をコードへ具体化"
    },
    {
      "from": "code",
      "to": "excel",
      "label": "検討結果を仕様書化"
    },
    {
      "from": "excel",
      "to": "review",
      "label": "コードと仕様の整合確認"
    },
    {
      "from": "review",
      "to": "approve",
      "label": "最終仕様を審議"
    },
    {
      "from": "approve",
      "to": "implement",
      "label": "仕様承認後に実装・試験"
    },
    {
      "from": "implement",
      "to": "test",
      "label": "人間が生成コードを確認"
    },
    {
      "from": "test",
      "to": "externalEvaluation",
      "label": "委託範囲を限定",
      "dashed": true
    }
  ],
  "groups": [
    {
      "title": "内製：GPT",
      "ids": [
        "premise"
      ]
    },
    {
      "title": "内製：GitHub Copilot",
      "ids": [
        "code",
        "implement"
      ]
    },
    {
      "title": "内製：Microsoft 365 Copilot",
      "ids": [
        "excel"
      ]
    },
    {
      "title": "内製：人間",
      "ids": [
        "policyApproval",
        "review",
        "approve",
        "test"
      ]
    },
    {
      "title": "外部委託",
      "ids": [
        "externalEvaluation"
      ]
    }
  ]
},
};
