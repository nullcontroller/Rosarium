"""Render essay-specific relationships using the existing editorial SVG format."""
import html
from pathlib import Path

OUT = Path("public/diagrams/editorial")
COLORS = {
    "light": {"ink": "#243439", "muted": "#4a6057", "line": "#728b7e", "accent": "#145b4f", "paper": "#f4f8f5"},
    "dark": {"ink": "#e3ece8", "muted": "#a6b9ba", "line": "#849f96", "accent": "#92d5c1", "paper": "#1c2b27"},
}


def text(x, y, value, size=16, color="ink", anchor="start", weight=400):
    return f'<text x="{x}" y="{y}" font-size="{size}" fill="{c[color]}" text-anchor="{anchor}" font-weight="{weight}">{html.escape(value)}</text>'


def box(x, y, w, h, accent=False, dash=False):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="5" fill="{c["paper"]}" stroke="{c["accent" if accent else "line"]}" stroke-width="1.5"' + (' stroke-dasharray="5 3"' if dash else '') + '/>'


def arrow(x1, y1, x2, y2):
    return f'<path d="M{x1} {y1} L{x2} {y2}" fill="none" stroke="{c["line"]}" stroke-width="1.5" marker-end="url(#arrow)"/>'


def write(name, w, h, parts, title, desc):
    svg = f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" role="img" aria-labelledby="title desc"><title id="title">{title}</title><desc id="desc">{desc}</desc><defs><marker id="arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7" fill="none" stroke="{c["line"]}" stroke-width="1.2"/></marker></defs><g font-family="Yu Gothic UI,Yu Gothic,system-ui,sans-serif">' + ''.join(parts) + '</g></svg>\n'
    (OUT / f"{name}-{layout}-{theme}.svg").write_text(svg, encoding="utf-8")


for theme, c in COLORS.items():
    for layout in ["wide", "narrow"]:
        narrow = layout == "narrow"
        stages = ["課題を理解", "方針に合意", "変更を利用", "使い続ける"]
        abilities = ["顧客要求管理", "要求・品質判断", "利用開始支援", "継続保守"]
        if narrow:
            w, h = 300, 562
            p = [text(150, 24, "顧客が改善を継続利用できる", 17, "accent", "middle", 600), text(18, 62, "価値の到達段階", 14, "muted"), text(180, 62, "支える能力", 14, "muted")]
            for i, (stage, ability) in enumerate(zip(stages, abilities)):
                y = 80 + i * 80
                p += [box(12, y, 130, 54, True), text(77, y + 32, stage, 16, anchor="middle"), box(170, y, 118, 54), text(229, y + 32, ability, 15, anchor="middle"), arrow(168, y + 27, 145, y + 27)]
                if i < 3:
                    p += [arrow(77, y + 56, 77, y + 77)]
            p += [text(150, 422, "能力を実行する仕組みへ具体化", 16, "accent", "middle", 600)]
            for i, label in enumerate(["業務プロセス", "責任と権限", "情報・データ", "システム・AI"]):
                x, y = 12 + (i % 2) * 144, 444 + (i // 2) * 54
                p += [box(x, y, 132, 42), text(x + 66, y + 27, label, 16, anchor="middle")]
        else:
            w, h = 680, 362
            p = [text(340, 24, "顧客が必要な改善を安全に利用し、業務を続けられる", 18, "accent", "middle", 600), text(12, 60, "価値の到達段階", 15, "muted")]
            for i, (stage, ability) in enumerate(zip(stages, abilities)):
                x = 12 + i * 170
                p += [box(x, 76, 146, 48, True), text(x + 73, 106, stage, 17, anchor="middle"), arrow(x + 73, 186, x + 73, 128), box(x, 190, 146, 46), text(x + 73, 219, ability, 16, anchor="middle")]
                if i < 3:
                    p += [arrow(x + 150, 100, x + 166, 100)]
            p += [text(340, 271, "能力を実行する仕組みへ具体化", 16, "accent", "middle", 600)]
            for i, label in enumerate(["業務プロセス", "責任と権限", "情報・データ", "システム・AI"]):
                x = 12 + i * 170
                p += [box(x, 294, 146, 46), text(x + 73, 323, label, 16, anchor="middle")]
        write("business-value-map", w, h, p, "価値の到達段階と業務能力", "仮想企業の概念図。要求管理、要求・品質判断、利用開始支援、継続保守が価値の到達段階を支える。業務プロセス、責任、情報、システムとして実現する。能力の対応は代表例であり、一対一に限定しない。")

        def process_row(y, x, gap, width):
            result = []
            for i, label in enumerate(["要求", "実装", "評価", "支援"]):
                px = x + i * (width + gap)
                result += [box(px, y, width, 42), text(px + width / 2, y + 27, label, 16, anchor="middle")]
                if i < 3:
                    result += [arrow(px + width + 2, y + 21, px + width + gap - 3, y + 21)]
            return result

        if narrow:
            w, h = 300, 502
            p = [text(12, 24, "現状：部門別の記録", 17, "muted", weight=600)]
            p += process_row(48, 12, 12, 60)
            for i, label in enumerate(["要望票", "実装票", "評価票", "支援票"]):
                x = 12 + i * 72
                p += [arrow(x + 30, 92, x + 30, 110), text(x + 30, 135, label, 14, "muted", "middle")]
            p += [text(150, 177, "引継ぎのたびに条件を再確認", 16, anchor="middle"), text(12, 225, "改善案：判断材料を共有", 17, "accent", weight=600)]
            p += process_row(249, 12, 12, 60)
            for i in range(4):
                x = 42 + i * 72
                p += [arrow(x, 332, x, 295)]
            p += [box(12, 338, 276, 66, True), text(150, 365, "顧客目的・利用条件・受入条件", 16, anchor="middle"), text(150, 388, "要求・試験結果・提供状態の対応", 15, "muted", "middle"), text(150, 430, "各工程が共通記録を参照・更新", 15, "muted", "middle"), f'<path d="M288 270 H294 V444 H6 V270 H9" fill="none" stroke="{c["line"]}" stroke-width="1.5" marker-end="url(#arrow)"/>' , text(150, 479, "利用結果を次の要求判断へ", 16, "accent", "middle")]
        else:
            w, h = 680, 342
            p = [text(12, 24, "現状：部門別の記録", 17, "muted", weight=600), text(364, 24, "改善案：判断材料を共有", 17, "accent", weight=600)]
            p += process_row(48, 12, 16, 64) + process_row(48, 364, 16, 64)
            for i, label in enumerate(["要望票", "実装票", "評価票", "支援票"]):
                x = 12 + i * 80
                p += [arrow(x + 32, 94, x + 32, 124), box(x, 130, 64, 46, dash=True), text(x + 32, 159, label, 15, "muted", "middle")]
                x = 396 + i * 80
                p += [arrow(x, 143, x, 95)]
            p += [box(364, 150, 304, 96, True), text(516, 178, "顧客目的・利用条件・受入条件", 16, anchor="middle"), text(516, 206, "要求・試験結果・提供状態の対応", 15, "muted", "middle"), text(516, 231, "各工程が参照・更新", 15, "muted", "middle"), text(164, 220, "引継ぎのたびに", 16, anchor="middle"), text(164, 245, "条件を再確認", 16, anchor="middle"), f'<path d="M668 69 H676 V274 H356 V69 H361" fill="none" stroke="{c["line"]}" stroke-width="1.5" marker-end="url(#arrow)"/>' , text(516, 309, "利用結果を次の要求判断へ", 16, "accent", "middle")]
        write("business-value-redesign", w, h, p, "部門別の記録と判断材料を共有する構造", "仮想企業の設計案。現状は要求、実装、評価、支援に別の記録があり、引継ぎ時に再確認する。改善案は顧客目的と受入条件等を関連付けた共通記録を参照・更新し、利用結果を次の要求判断へ戻す。")

        # Relationships, not extra prose: each diagram has its own reading task.
        w = 300 if narrow else 680
        h = 432 if narrow else 220
        labels = [("作業", "実装・試験"), ("Output", "修正プログラム"), ("Outcome", "顧客が利用"), ("Value", "業務を継続")]
        p = []
        for i, (label, detail) in enumerate(labels):
            x, y = (24, 12 + i * 108) if narrow else (12 + i * 170, 18)
            bw = 252 if narrow else 146
            p += [box(x, y, bw, 68, i == 3), text(x+bw/2, y+26, label, 17, "accent", "middle", 600), text(x+bw/2, y+51, detail, 16, anchor="middle")]
            if i < 3:
                condition = ["品質を備える", "導入・利用できる", "目的に寄与する"][i]
                if narrow:
                    p += [arrow(150,y+70,150,y+103), text(164,y+92,condition,14,"muted")]
                else:
                    p += [arrow(x+bw+2,y+34,x+166,y+34), text(x+bw/2,132,condition,15,"muted","middle")]
        if not narrow:
            p += [text(340,185,"成果物から価値へは、品質・利用・目的との適合が必要",16,"accent","middle")]
        write("business-value-outcomes", w, h, p, "作業から価値へつながる条件", "仮想企業の概念図。実装と試験から修正プログラムを作り、顧客の利用を経て業務継続へつなぐ。品質、導入・利用の成立、目的への寄与を段階ごとに確かめる。")

        h = 390 if narrow else 280
        p = []
        for row, (title, queue) in enumerate([("実装が制約",0),("実装だけを高速化",1)]):
            y = 40 + row * (184 if narrow else 136)
            p += [text(12,y-16,title,17,"accent",weight=600)]
            for i, label in enumerate(["要求","実装","評価","利用"]):
                x = 12+i*(72 if narrow else 170)
                bw = 60 if narrow else 146
                p += [box(x,y,bw,44,i==queue+1),text(x+bw/2,y+28,label,16,anchor="middle")]
                if i<3:p += [arrow(x+bw+2,y+22,x+bw+(9 if narrow else 20),y+22)]
            qx = (114 if narrow else 255) if queue==0 else (186 if narrow else 425)
            p += [text(qx,y+70,"待ち",15,"accent","middle",600)]
            for dot in range(3):
                p += [f'<circle cx="{qx-13+dot*13}" cy="{y+87}" r="3" fill="{c["accent"]}"/>']
        write("business-value-constraints",w,h,p,"実装の高速化とボトルネックの移動","仮想企業の概念図。実装待ちを減らしても評価能力が変わらなければ評価待ちへ移り、顧客の利用開始は同じ割合で早くならない。点は待ちの存在を示し、件数や測定値ではない。")

        h = 484 if narrow else 245
        p = []
        phases = [("価値・能力", "何を実現するか"),("現状との差", "どこが不足するか"),("業務・責任", "誰が何を担うか"),("要求・移行", "どう実現するか"),("評価・改善", "価値を確かめる")]
        for i,(label,detail) in enumerate(phases):
            x,y = (24,10+i*92) if narrow else (10+i*136,36)
            bw=252 if narrow else 116
            p += [box(x,y,bw,66,True),text(x+bw/2,y+25,label,16,"accent","middle",600)]
            if narrow:p += [text(x+bw/2,y+49,detail,15,anchor="middle")]
            else:
                # Split meaningful phrases rather than shrinking long labels.
                words=[("何を実現", "するか"),("どこが不足", "するか"),("誰が何を", "担うか"),("どう実現", "するか"),("価値を", "確かめる")][i]
                p += [text(x+bw/2,143,words[0],16,anchor="middle"),text(x+bw/2,166,words[1],16,anchor="middle")]
            if i<4:p += [arrow(150,y+68,150,y+88)] if narrow else [arrow(x+bw+2,y+33,x+132,y+33)]
        if not narrow:p += [text(340,220,"不足や条件の変化が分かれば、対応する判断へ戻る",15,"muted","middle")]
        write("business-value-design",w,h,p,"価値を起点とする設計判断の順序","価値と必要な業務能力を定め、現状との差を調べ、業務と責任、システム要求と移行、評価方法を具体化する。不足や条件の変化に応じて判断を見直す。")

        h = 338 if narrow else 285
        positions = [(72,50),(228,50),(228,225),(72,225)] if narrow else [(120,50),(560,50),(560,205),(120,205)]
        p=[]
        for i,(label,detail) in enumerate([("価値を定める","目的・守る条件"),("限定して試す","利用結果を観測"),("根拠を評価","便益・負担・リスク"),("設計を見直す","範囲・責任・資源")]):
            x,y=positions[i];bw=132 if narrow else 204
            p += [box(x-bw/2,y,bw,65,True),text(x,y+25,label,16,"accent","middle",600),text(x,y+48,detail,14 if narrow else 16,anchor="middle")]
        left,right=(72,228) if narrow else (120,560)
        p += [arrow(left+(68 if narrow else 105),82,right-(68 if narrow else 105),82),arrow(right,117,right,positions[2][1]-5),arrow(right-(68 if narrow else 105),positions[2][1]+32,left+(68 if narrow else 105),positions[2][1]+32),arrow(left,positions[3][1]-5,left,117)]
        p += [text(w/2,179 if narrow else 164,"指標は判断に使う",16,"muted","middle")]
        write("business-value-learning",w,h,p,"業務価値の評価と設計の改善","価値と守る条件を定め、限定した試行から利用結果を観測し、便益・負担・リスクの根拠を評価する。範囲、責任、資源配分を見直して次の試行へつなぐ。")
