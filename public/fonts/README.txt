Noto typography assets

Noto Sans JP: variable weight 400-600, WOFF2.
Noto Serif JP: static weight 600, WOFF2.
Both are redistributed under the SIL Open Font License 1.1.
See the two OFL notices and provenance.json in this directory.

Official sources:
https://github.com/google/fonts/tree/main/ofl/notosansjp
https://github.com/google/fonts/tree/main/ofl/notoserifjp

These files contain characters used by the retained site, plus ASCII.
Uncovered characters fall back to the existing Japanese system fonts.
The brand wordmark, code fonts and KaTeX fonts remain separate.

Authoring only: scripts/prepare-typography-fonts.py converts official TTF
inputs using FontTools with WOFF2 support. Run after a normal site build
when new characters need to be added. It also embeds each published SVG's
own small Noto subset, since SVG images cannot fetch external web fonts.
The ordinary build and browser have no new dependency or font service.
