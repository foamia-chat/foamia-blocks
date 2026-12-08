# Foamia Blocks

Foamia Chat のブロックプログラミングエディター「Foamia Blocks」のソースコードです。

[PenguinMod](https://github.com/PenguinMod/penguinmod.github.io)（Scratch / TurboWarp のフォーク）をベースに、Foamia 向けにカスタマイズしています。

- テーマカラーを Foamia ティール（#0F9D91）に変更
- コミュニティ機能・プロジェクトページ・フィードバック導線を削除し、エディター専用に
- 拡張機能ギャラリーの拡張（92件）を自前配信に取り込み（`static/extensions/`）
- 本番: https://foamia.web.app/blocks/editor

## ビルド

```sh
npm install --ignore-scripts
ROOT=https://foamia.pages.dev/blocks/ npm run build
```

成果物は `build/` に出力されます。

## ライセンス

GPL-3.0（ベースの PenguinMod / TurboWarp / Scratch のライセンスに従います）。Scratch は Scratch Foundation の商標です。
