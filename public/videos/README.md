# 動画ファイル配置フォルダ

このフォルダに4つのメンバー紹介動画を配置してください。

## ファイル名の例

推奨するファイル名：
- `member1.mp4`
- `member2.mp4`
- `member3.mp4`
- `member4.mp4`

## 動画の仕様

- **アスペクト比**: 縦長 4:6 (横:縦)
- **推奨解像度**: 720x1080 または 1080x1620
- **フォーマット**: MP4 (H.264コーデック推奨)

## 使い方

1. このフォルダに動画ファイルを配置
2. `/src/components/sections/MembersSlider.jsx` の11-16行目を編集
3. `videoUrl` に動画のパスを設定

```javascript
const videos = [
  { id: 1, title: 'メンバー紹介動画 1', videoUrl: '/videos/member1.mp4' },
  { id: 2, title: 'メンバー紹介動画 2', videoUrl: '/videos/member2.mp4' },
  { id: 3, title: 'メンバー紹介動画 3', videoUrl: '/videos/member3.mp4' },
  { id: 4, title: 'メンバー紹介動画 4', videoUrl: '/videos/member4.mp4' },
];
```

## 注意

- ファイルサイズが大きすぎると読み込みに時間がかかります
- Web用に最適化された動画を使用することをおすすめします

