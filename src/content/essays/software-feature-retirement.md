---
title: "機能を廃止するという設計 ― ソフトウェアの引き算"
summary: "Rosariumの独自更新ボタンとPWA廃止を例に、機能を減らす設計を考える。画面から隠すだけでは終わらない処理と、残すべき保存データを分ける。"
layer: publication
publication_format: essay
kind: essay
section: essays
status: draft
public: false
last_updated: "2026-12-09"
entry_points: [ai]
tags: [ソフトウェア設計, ライフサイクル, 互換性, 保守]
---

Rosariumには、独自の更新ボタンがありました。でも、ブラウザには、もともと再読み込みの機能があります。

同じような操作を、なぜサイト側でも維持するのか。必要性を見直した結果、Rosariumでは独自更新ボタンをやめ、通常ブラウザの機能へ戻すことにしました。

ソフトウェア開発では、新しいボタンが増えると成果が見えます。ボタンが減ると、何も作っていないように見えるかもしれません。それでも私は、不要な機能を安全に終えることも設計だと考えます。





## ボタン一つでも、維持する仕事はある

ボタンを置くだけなら、小さな変更に見えます。しかし、その裏にはクリックを受ける処理、更新の状態、通知、見た目、テスト、使い方の案内があります。どれだけ実装が短くても、将来の変更で確認する対象になります。

Rosariumの更新機能は、PWAというアプリ化の仕組みとも関係していました。通常のWebサイトとして読む用途に絞るなら、ブラウザの標準機能へ任せる選択肢があります。一方、専用のオフライン閲覧やアプリとして使う価値は失います。PWAそのものが悪いのではなく、このサイトで何を提供し続けるかの判断です。

「あると便利」と「自分で維持する価値がある」は、同じとは限りません。使う人、利用目的、代替手段、失うものを確かめてから決めたいところです。利用頻度が低くても、障害時の復旧などに必要な機能なら、簡単にはやめられません。

将来使うかもしれないという予想だけで作り込まない、という[YAGNIの考え方](https://martinfowler.com/bliki/Yagni.html)も参考になります。ただし、すでに利用者がいる機能を、調べずに削除してよいという意味ではありません。



<span id="機能は画面より広い範囲に存在する" aria-hidden="true"></span>
<span id="非表示は廃止の完了条件にならない" aria-hidden="true"></span>

## 隠したボタンの裏で、処理は動いていないか

更新ボタンを画面から消しても、裏で更新を確認する処理やキャッシュが動いていれば、維持する対象は残ります。機能を隠すことと、廃止することは違います。

<figure class="diagram diagram-static editorial-figure">
<div class="editorial-wide">
<a class="diagram-light" href="/diagrams/ai-design-essays/retirement-boundary-wide-light.svg" aria-label="画面と実行経路は別の境界を拡大表示"><img class="diagram-light" src="/diagrams/ai-design-essays/retirement-boundary-wide-light.svg" width="680" height="280" alt="非表示では入口を隠してもバックグラウンド処理と保存領域は残る。廃止では対象処理を止め、残す保存データへの経路を別に維持する。" loading="lazy" decoding="async" /></a>
<a class="diagram-dark" href="/diagrams/ai-design-essays/retirement-boundary-wide-dark.svg" aria-label="画面と実行経路は別の境界を拡大表示"><img class="diagram-dark" src="/diagrams/ai-design-essays/retirement-boundary-wide-dark.svg" width="680" height="280" alt="非表示では入口を隠してもバックグラウンド処理と保存領域は残る。廃止では対象処理を止め、残す保存データへの経路を別に維持する。" loading="lazy" decoding="async" /></a>
</div>
<div class="editorial-narrow">
<a class="diagram-light" href="/diagrams/ai-design-essays/retirement-boundary-narrow-light.svg" aria-label="画面と実行経路は別の境界を拡大表示"><img class="diagram-light" src="/diagrams/ai-design-essays/retirement-boundary-narrow-light.svg" width="280" height="480" alt="非表示では入口を隠してもバックグラウンド処理と保存領域は残る。廃止では対象処理を止め、残す保存データへの経路を別に維持する。" loading="lazy" decoding="async" /></a>
<a class="diagram-dark" href="/diagrams/ai-design-essays/retirement-boundary-narrow-dark.svg" aria-label="画面と実行経路は別の境界を拡大表示"><img class="diagram-dark" src="/diagrams/ai-design-essays/retirement-boundary-narrow-dark.svg" width="280" height="480" alt="非表示では入口を隠してもバックグラウンド処理と保存領域は残る。廃止では対象処理を止め、残す保存データへの経路を別に維持する。" loading="lazy" decoding="async" /></a>
</div>
</figure>

どこまで撤去するかは、依存関係を見て決めます。更新のための処理と、ブックマークを保存する処理が一緒になっていたら、前者だけを消すつもりで後者を壊すかもしれません。コードに加え、設定、画像、生成処理、運用手順まで確認する必要があります。

逆に、古いという理由ですべて消すのも危険です。他の機能が使う共通処理や、利用者のデータを読むための処理は残します。検索で参照が見つからないだけでは、動的な読み込みや外部からの利用まで否定できません。

一時的に実装を残す移行期間もあります。その場合は、何のために残し、いつ撤去するかを決めます。見えなくなったから完了、ではなく、提供を終えたものと、まだ守るものを分けるのが出発点です。



<span id="互換性と保存データは別々に設計する" aria-hidden="true"></span>
<span id="rosariumのpwa廃止で確認したこと" aria-hidden="true"></span>

## Rosariumで消えたものと、残ったもの

Rosariumでは、PWAによるアプリ化、専用オフライン閲覧、独自更新ボタンと関連処理を廃止しました。公開履歴とソースを照合し、2026年12月8日の確認では、本番の更新ボタンとManifestの指定がなく、旧Service WorkerとManifestのURLは404でした。Service Workerは、ブラウザ内で通信やキャッシュを扱う仕組みです。

ただし、配信するファイルを消しても、過去のブラウザの状態まで消えるとは限りません。旧PWAを再現した隔離環境では、**古いService Workerの登録とキャッシュが残りました。** 新しい環境で登録がないことと、古い環境からの移行が済んだことは別です。

一般に、[Service Workerの登録解除](https://developer.mozilla.org/en-US/docs/Web/API/ServiceWorkerRegistration/unregister)と、[キャッシュの削除](https://developer.mozilla.org/en-US/docs/Web/API/CacheStorage/delete)も別の操作です。どちらのためにも、ブックマークなどの保存データをまとめて初期化する必要はありません。

今回は、著者が利用者なしと判断して完全削除を選び、自動移行処理を残さなかった例です。これは利用状況についての著者の申告を前提とし、全利用環境を解析で確認した結果ではありません。利用者がいるサービスの標準的な廃止手順として、そのまま勧めるものでもありません。

ブックマークと読書進捗はPWAとは別の機能として残しています。隔離環境の検証では保存データを保全しましたが、すべての既存ブラウザを確認したとは言えません。旧登録やキャッシュが自動的に消えたとも扱っていません。



<span id="廃止判断は利用と依存の証拠から始める" aria-hidden="true"></span>
<span id="廃止の工程を戻せる変更単位へ分ける" aria-hidden="true"></span>

## 必要な機能を、安心して残すために

機能をやめるときは、代わりの操作、残すデータ、旧環境への影響を先に決めます。それから、小さな単位で処理や資材を外し、検索やブックマークなど、残す機能が動くかを確かめます。データを書き換える移行では、コードを戻すだけで復旧できない場合にも注意が必要です。

公開した機能なら、利用者への案内や移行期間も必要になります。非常時の機能なら、使われていないという数字だけで廃止しません。元に戻す条件や、残した互換処理の終了条件も含めて、提供を終えるまでを設計します。

この考え方は、[作った後の維持・整理](/essays/ai-technical-debt-and-maintenance/)とも関係します。ただし、機能をやめれば必ず負担が減るわけではありません。移行の方が大変なら、今は維持するという判断もあります。

ソフトウェアの価値は、ボタンの数では決まりません。必要なことを、理解し、直し、確かめられる範囲で提供する。そのために機能を引くことも、追加することと同じように設計の仕事です。
