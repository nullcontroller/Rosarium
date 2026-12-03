---
title: "02. システム全体構成と技術選定"
summary: "Windows PC内でのソース・データ保管とアプリ実行、Tailscaleでの非公開接続、共通Web UIを、個人利用の目的に対応付ける。"
layer: "publication"
kind: "case"
section: "cases"
case_context: "personal"
case_specialty: "システム方式設計・システムアーキテクチャ"
status: "published"
public: true
lifecycle: "active"
published_at: "2026-11-28"
last_updated: "2026-12-03"
entry_points: ["ai"]
tags: ["個人開発", "システム方式設計", "運用設計"]
series: "asset-management-app-a-architecture"
series_title: "個人資産管理Webアプリの設計と開発 ― 低コスト・低保守負担を目指したシステム構築"
order: 2
---

## この章の問い

場所や端末を使い分けて利用しながら、個人で管理し続けやすい構成をどう選んだか。

<figure class="diagram diagram-static" data-visual-enrichment="asset-system"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/asset-system-mobile-light.svg" width="320" height="875"><img class="diagram-light" src="/assets/visual-enrichment/asset-system-desktop-light.svg" width="880" height="450" alt="Windows/Android端末はTailscale経由でPC上のWebアプリを使う。ソースと金融データ正本はPC内。夜間に公開市場情報を取得し、月末にHDDへバックアップする。PCとネットワークへの接続が前提。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/asset-system-mobile-dark.svg" width="320" height="875"><img class="diagram-dark" src="/assets/visual-enrichment/asset-system-desktop-dark.svg" width="880" height="450" alt="Windows/Android端末はTailscale経由でPC上のWebアプリを使う。ソースと金融データ正本はPC内。夜間に公開市場情報を取得し、月末にHDDへバックアップする。PCとネットワークへの接続が前提。" loading="lazy" decoding="async"></picture><figcaption>資産管理アプリAのシステム全体構成</figcaption></figure>

## Windows PC内での保管と実行

アプリのソースファイルとデータはWindows PC内で保管する。アプリの実行、計算処理、金融データの正本保持も同じPCが担う。

遠隔からWebアプリを利用するときは、Tailscaleによる非公開ネットワーク経由でこのPCへ接続する。PC内での保管・実行と、利用端末からの接続経路を分けて構成した。

## Windows・Androidで同じ画面を使う

Windows・Androidからは共通のWeb UIを利用する。データと計算処理をWindows PCへ集め、端末ごとに別々の資産データを管理する作業を避けた。接続できるときに同じ資産状態を参照し、更新する。

Pythonで計算や保存を扱い、JavaScript・HTML・CSSで画面を構成した。保存にはJSONとMarkdownを使う。個人利用の規模に合わせ、追加のデータベースや端末別のネイティブアプリを管理する構成を増やさず、共通のWebアプリにまとめた。

<figure class="diagram diagram-static" data-visual-enrichment="asset-responsibility"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/asset-responsibility-mobile-light.svg" width="320" height="515"><img class="diagram-light" src="/assets/visual-enrichment/asset-responsibility-desktop-light.svg" width="800" height="300" alt="端末側のWeb UIとPC側の計算・保存・正本保持を二つの責務として示す。端末では共通のWeb UIを操作し、金融データの正本と計算処理はWindows PCに集約する。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/asset-responsibility-mobile-dark.svg" width="320" height="515"><img class="diagram-dark" src="/assets/visual-enrichment/asset-responsibility-desktop-dark.svg" width="800" height="300" alt="端末側のWeb UIとPC側の計算・保存・正本保持を二つの責務として示す。端末では共通のWeb UIを操作し、金融データの正本と計算処理はWindows PCに集約する。" loading="lazy" decoding="async"></picture><figcaption>保管する場所と、使う端末を分ける</figcaption></figure>


## 非公開接続とPWAによる利用

Tailscaleによる非公開ネットワークからPCへ接続し、本人の利用端末でアプリを操作する。金融取引を対象外としたうえで、保存する金融情報も公開先を限定して扱う。

PWA（Progressive Web App）により、共通のWeb UIをアプリとして起動できる。資産データの鮮度を優先し、利用時はPCとネットワークへの接続を前提とする。端末別の実装を増やすより、個人で利用するための画面と接続経路を揃えることを重視した。

このように、ソースとデータの保管・実行をWindows PC内にまとめ、遠隔接続と端末上の利用を組み合わせた。日常的に維持する対象を限定しながら、複数端末から同じ資産状態を確認できる構成である。

## 次の論点

[第3章：資産価格の取得方式](/cases/asset-management-app-a-architecture/market-data/)へ進む。
