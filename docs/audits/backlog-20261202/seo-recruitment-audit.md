# SEO・採用導線・計測監査（部分完了）

## 確認した証拠

`live-audit.json` は2026-12-02の公開9URLをHTTP取得したもの。全件200。7HTMLのcanonical、lang、title/description、OG、JSON-LD、robotsと、robots.txt/sitemap.xmlを保存した。JavaScript/GA4は実行していない。これはGoogleの実インデックス状態・順位・訪問数を証明しない。

ビルド検証では203HTML、内部リンク/資産12,127件、141 sitemap URL、indexable孤立ゼロ、公開・互換・退役の境界、SEO/GA単一ソースと除外運用が検査されている。全公開URLのライブステータス照合は未実施。

## 診断

- 今回取得した公開ルートに意図しないnoindexや誤ったcanonicalは未検出。単純に検索流入が少ないことをクロール不具合と断定できない。
- トップは専門領域とAbout/キャリア/事例の入口、代表顧客サポート事例を既に持つ。72→96%はPoCであり、本番効果未測定の区別もある。不要なトップ再設計や成果の書換えは行わない。
- キャリアからLinkedInプロフィールへ到達でき、詳細職歴・資格との責務を分けている。実際の採用関係者による30秒評価は未実施。
- Aboutに利用者向け旧英語表記Career/Caseと内容のない目次表示を確認。名称を統一し、空の目次を非表示とした（P2）。要求された知識体系図で分野と事例の関係を示した。
- 事例一覧では一事例の情報範囲が線だけで判別しづらかった。共通の外枠に全説明・仮想設計への導線をまとめた（明示依頼/P2）。
- 取得したレスポンスではCSP/HSTS/nosniff/referrer-policyヘッダーを確認できない。HTML変更だけで全ヘッダーを設定できるとは扱わない。ホスティング制約とDOM/外部資源実査をNFR計画で扱う。現状から直ちに侵害やXSS成立を断定しない。

## 計測の範囲

GA4設定は既存GoogleAnalyticsコンポーネントを正本とし、自動検証・localhost・Tailscale・明示/永続opt-outの除外を既存検査で確認した。今回のブラウザーは最初の遷移前にblockAnalyticsを適用。新規イベントは追加していない。

GA4/Search Consoleアカウントの内部データ、所有権/送信済みsitemapの管理画面、参照流入レポートは取得していない。2026-12-01に著者が提示した過去3か月の観測（表示97、クリック1=本人申告、登録114/未登録3、ロザリウムとは47表示0クリック、リバースエンジニアリング レガシーシステム1表示0クリック）をライブ値へ更新しない。検索順位・GAアクティブユーザー・採用接触件数とは区別する。

## LinkedIn掲載候補と運用

- [キャリア](https://rosarium-tech.com/career/): 実経験と専門性の入口。
- [事例一覧](https://rosarium-tech.com/cases/): 実務/個人/仮想の境界を確認できる。
- [顧客サポートDX Book](https://rosarium-tech.com/cases/customer-support-ai-dx/): 要求・設計・PoCの根拠を順に説明できる。
- [個人資産管理アプリBook](https://rosarium-tech.com/cases/asset-management-app-a-architecture/): 個人開発であることを保ち、方式選定・運用・品質を示せる。

プロフィール変更・投稿・DMは行っていない。外部流入は既存のsource/medium/referralで確認し、個人情報を含むパラメータを追加しない。公開後28日を一つの観測窓として、同条件のSearch Console表示/クリック/クエリ/対象ページと、GA流入元・代表事例到達を別々に比較する。少数値の変動を因果的な改善効果と断定しない。

## 残る検証

主要ページの本番ブラウザー表示、低速通信、全URLのHTTP、検索パラメータURL、重複descriptionの意味監査、LinkedIn実プレビュー、ユーザーの到達評価、GA/SC管理画面、手動アクセシビリティは未完了。検索順位やインデックス反映は検索エンジン側と需要にも依存する。変更はステージングまで、本番未反映。

## 全公開URLの追加検査

live-all-urls.jsonでsitemap全141URLとUTM付きrootをHTTP取得し全200、意図して用意した未知パスは404。canonicalやrobotsも保存した。検査は4並列、JavaScript/解析未実行。全URLのHTTPという未完了項目は解消したが、Googleによる登録・順位やLinkedIn実プレビュー、GA/SC管理画面の確認とは区別する。既存GAはsend_page_view:falseと明示page_viewの構成、host/自動化/opt-outガード、許可UTMだけの転送を実装で確認した。SPA遷移を仮定した新イベントは追加していない。

UI隔離版の通常/レビュービルド、238テスト、12ブラウザー表示条件は成功。用語追加案の容量失敗は別案件として保留し、SEO改善の成功へ混ぜない。
