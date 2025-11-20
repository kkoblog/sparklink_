# 画像ファイル配置フォルダ

このフォルダにロゴやその他の画像を配置してください。

## 使用例

### ロゴ画像
- `logo.png` - ヘッダーのロゴ
- `logo.svg` - SVGフォーマットのロゴ（推奨）

### その他の画像
- 背景画像
- アイコン画像
- プロダクト画像
- チームメンバーの写真

## 推奨フォーマット

- **ロゴ**: SVG または PNG（透過背景）
- **写真**: JPG または WebP
- **アイコン**: SVG または PNG

## 画像の使い方

### HTMLから参照する場合
```html
<img src="/images/logo.png" alt="Spark Link" />
```

### CSSから参照する場合
```css
background-image: url('/images/background.jpg');
```

### Reactコンポーネントから参照する場合
```jsx
<img src="/images/logo.png" alt="Spark Link" />
```

## 画像の最適化

- Web用に圧縮された画像を使用してください
- 大きな画像は適切なサイズにリサイズしてください
- 可能な限りWebP形式の使用をおすすめします

## フォルダ構成（例）

```
public/images/
├── logo.svg              # ヘッダーロゴ
├── logo-white.svg        # 白いロゴ（ダークモード用）
├── members/              # メンバー写真
│   ├── member1.jpg
│   ├── member2.jpg
│   └── ...
├── works/                # 実績画像
│   ├── project1.jpg
│   └── ...
└── icons/                # アイコン
    └── ...
```

