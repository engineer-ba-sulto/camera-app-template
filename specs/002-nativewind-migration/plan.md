# Nativewind Migration Implementation Plan

## Overview

React Native Camera App TemplateのStyleSheetをNativewindに移行する実装計画

## Technical Context

- Nativewindを採用しているので、StyleSheetからNativewindに修正したい
- 既存のNativewind設定は完了済み（tailwind.config.js, babel.config.js, global.css）
- 移行対象：メイン画面、カメラコンポーネント、その他のUI要素

## Current State Analysis

### StyleSheet使用箇所

1. **メイン画面** (`src/app/(tabs)/index.tsx`)
   - コンテナ、タイトル、カメラコンテナ、ボタンコンテナ
   - 画像表示、ステータス表示、分析結果表示
   - 合計15個のスタイル定義

2. **カメラコンポーネント** (`src/components/ui/CameraView.tsx`)
   - カメラUI、ボタン配置、権限表示
   - 合計10個のスタイル定義

3. **タブレイアウト** (`src/app/(tabs)/_layout.tsx`)
   - インラインスタイル使用（移行対象外）

## Migration Strategy

### Phase 1: Design System Planning

- Tailwindクラスの設計とカスタムカラーパレットの定義
- コンポーネント別のスタイルマッピング設計
- レスポンシブデザインの考慮

### Phase 2: Main Screen Migration

- `src/app/(tabs)/index.tsx`のStyleSheetをNativewindクラスに変換
- レイアウト、タイポグラフィ、カラーの移行
- ボタンとコンテナのスタイリング

### Phase 3: Camera Component Migration

- `src/components/ui/CameraView.tsx`のStyleSheetをNativewindクラスに変換
- カメラUI、ボタン、オーバーレイのスタイリング
- 透明度とボーダーの処理

### Phase 4: Testing and Refinement

- 移行後の動作確認
- スタイルの微調整
- パフォーマンステスト

## Implementation Details

### Tailwind Class Mapping

```typescript
// メイン画面のスタイルマッピング例
container: "flex-1 p-5 bg-gray-100";
title: "text-2xl font-bold text-center mb-5 text-gray-800";
cameraContainer: "h-75 w-full mb-5 rounded-lg overflow-hidden";
buttonContainer: "flex-row justify-around flex-wrap mb-5 w-full gap-2.5";
```

### Custom Colors (tailwind.config.js拡張)

```javascript
theme: {
  extend: {
    colors: {
      primary: '#007AFF',
      error: '#FF3B30',
      success: '#34C759',
    }
  }
}
```

## Success Criteria

- [ ] すべてのStyleSheetがNativewindクラスに移行される
- [ ] 既存のデザインと同等の見た目を維持する
- [ ] パフォーマンスが劣化しない
- [ ] コードの可読性が向上する
- [ ] メンテナンス性が向上する

## Risk Mitigation

- 段階的な移行でリスクを最小化
- 各段階での動作確認
- 必要に応じたスタイルの微調整

## Timeline

- Phase 1: 設計 (1時間)
- Phase 2: メイン画面移行 (2時間)
- Phase 3: カメラコンポーネント移行 (1.5時間)
- Phase 4: テスト・調整 (1時間)

Total: 約5.5時間
