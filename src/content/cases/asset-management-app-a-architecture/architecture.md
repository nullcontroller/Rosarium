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
last_updated: "2026-12-04"
entry_points: ["ai"]
tags: ["個人開発", "システム方式設計", "運用設計"]
series: "asset-management-app-a-architecture"
series_title: "個人資産管理Webアプリの設計と開発 ― 低コスト・低保守負担を目指したシステム構築"
order: 2
---

## この章の問い

場所や端末を使い分けて利用しながら、個人で管理し続けやすい構成をどう選んだか。

## Windows PC内での保管と実行

アプリのソースファイルとデータはWindows PC内で保管する。アプリの実行、計算処理、金融データの正本保持も同じPCが担う。

遠隔からWebアプリを利用するときは、Tailscaleによる非公開ネットワーク経由でこのPCへ接続する。PC内での保管・実行と、利用端末からの接続経路を分けて構成した。

## Windows・Androidで同じ画面を使う

Windows・Androidからは共通のWeb UIを利用する。データと計算処理をWindows PCへ集め、端末ごとに別々の資産データを管理する作業を避けた。接続できるときに同じ資産状態を参照し、更新する。

Pythonで計算や保存を扱い、JavaScript・HTML・CSSで画面を構成した。保存にはJSONとMarkdownを使う。個人利用の規模に合わせ、追加のデータベースや端末別のネイティブアプリを管理する構成を増やさず、共通のWebアプリにまとめた。PWA（Progressive Web App）として同じWeb UIを起動する方式も、この共通化の上に位置付けている。

<figure class="diagram diagram-static editorial-figure" data-editorial-figure="asset-local-boundary">
<div class="editorial-wide">
<img class="diagram-light" src="/diagrams/editorial/asset-local-boundary-wide-light.svg" width="760" height="340" alt="端末からTailscale経由でWindows PCのアプリへ接続する。ソースと金融データの正本はPC内。市場公開情報を夜間取得し、月末に外付けHDDへ最新3回分を保管する。" loading="lazy" decoding="async" />
<img class="diagram-dark" src="/diagrams/editorial/asset-local-boundary-wide-dark.svg" width="760" height="340" alt="端末からTailscale経由でWindows PCのアプリへ接続する。ソースと金融データの正本はPC内。市場公開情報を夜間取得し、月末に外付けHDDへ最新3回分を保管する。" loading="lazy" decoding="async" />
</div>
<div class="editorial-narrow">
<img class="diagram-light" src="/diagrams/editorial/asset-local-boundary-narrow-light.svg" width="300" height="520" alt="端末からTailscale経由でWindows PCのアプリへ接続する。ソースと金融データの正本はPC内。市場公開情報を夜間取得し、月末に外付けHDDへ最新3回分を保管する。" loading="lazy" decoding="async" />
<img class="diagram-dark" src="/diagrams/editorial/asset-local-boundary-narrow-dark.svg" width="300" height="520" alt="端末からTailscale経由でWindows PCのアプリへ接続する。ソースと金融データの正本はPC内。市場公開情報を夜間取得し、月末に外付けHDDへ最新3回分を保管する。" loading="lazy" decoding="async" />
</div>
<figcaption>矢印は接続先と、市場情報・バックアップのデータの向きを示します。</figcaption></figure>

## 非公開接続とPWAによる利用

Tailscaleによる非公開ネットワークからPCへ接続し、本人の利用端末でアプリを操作する。金融取引を対象外としたうえで、保存する金融情報も公開先を限定して扱う。

資産データの鮮度を優先し、利用時はPCとネットワークへの接続を前提とする。端末別の実装を増やすより、個人で利用するための画面と接続経路を揃えることを重視した。

## 次の論点

[第3章：資産価格の取得方式](/cases/asset-management-app-a-architecture/market-data/)へ進む。
