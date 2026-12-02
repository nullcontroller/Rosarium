# 依存更新専用変更セット

基準3de8123。用語改訂は含まない。Astro7.4.7、許容範囲内のfast-uri/sharp/smol-toml/source-map-js/undici/Vite/Zodを更新。親Astroが要求する内部依存の追加・major変更と各プラットフォーム向けoptionalパッケージを含む詳細はlock-changes.json。直接の新規ライブラリは追加していない。Node下限22.23.4（採用Astro要件）、CIは既存Node24。

隔離npm ci --ignore-scripts成功。型検査・241テスト・通常/レビュー両ビルド成功。監査はhigh5/moderate3/low4計12パッケージから、high0/moderate0/low4へ減少。残るKaTeXとそのラッパー3件は個別承認の必要なoverrideを適用していない。更新前の原稿1,446項目の検証であり、新しい1,474項目との組合せ検証は別に必要。

KaTeX案: 根拠GHSA-238p-pmpm-9mq7、影響0.16.47（rehype-katex/micromark-extension-math配下）。候補は既にroot採用の0.18.7に限定したoverride。0.x minorを跨ぐため著者の個別承認後に隔離インストールし、160式/MathML/HTML/CSS/PC・スマートフォン/Light・Dark/no-JS/パネル/両ビルドを比較する。今回は未適用。監査警告0件とは報告しない。

本番公開・master反映なし。package/lock対を基準に戻すことで未公開変更を可逆的に取り消せる。共有node_modulesは変更せず、このworktree専用の実インストールを使用。Windowsでの検証でありLinux CIの実行は未実施。
