# Loop Room

Next.js + TypeScript + Tailwind CSSで作った、1ページだけの小さなループ再生Webアプリです。

## 起動方法

最初に必要なものを入れます。

```bash
npm install
```

開発サーバーを起動します。

```bash
npm run dev
```

ブラウザで次を開きます。

```text
http://localhost:3000
```

## 音源の置き方

音を鳴らしたい場合は、音源ファイルを次の場所に置いてください。

```text
public/loop.mp3
```

`public/loop.mp3` がまだ無い場合でも、画面は表示されます。Playを押したときに、音源が見つからないメッセージが出ます。

## できること

- Play / Stopボタンでループ音源を操作
- Volumeスライダーで音量調整
- 黒〜深い夜色の背景がゆっくり揺れる
- 短い言葉の断片が画面上を漂う
- スマホでも見やすい1ページ構成
