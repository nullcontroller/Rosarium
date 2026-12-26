"""Render the two essay-specific concepts using the existing editorial SVG format."""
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
