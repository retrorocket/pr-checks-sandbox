# pr-checks-sandbox

GitHub の PR Checks（Aikido / Socket / dependency-review など）を安全に試すためのテスト用リポジトリです。
本番コードは入っていません。テスト用 PR は **マージしないでください**。

## 中身

| ファイル | 役割 |
| --- | --- |
| `package.json` / `package-lock.json` | 依存は `express` のみ。`main` の時点では脆弱性 0 件 |
| `index.js` | 最小の Express アプリ（動作確認用） |
| `.github/workflows/dependency-review.yml` | GitHub 標準の Dependency Review。依存の追加・削除一覧を PR にコメントし、High 以上の脆弱性で失敗 |
| `scripts/create-test-prs.sh` | テスト用ブランチ 2 本を作って PR を開くスクリプト |

## セットアップ

1. GitHub で新しいリポジトリを作る（例: `pr-checks-sandbox`）。
   - **パブリック推奨**。プライベートで Dependency Review を使うには GitHub Code Security が必要です。
2. このフォルダを push する。

   ```bash
   cd pr-checks-sandbox
   git init -b main
   git add .
   git commit -m "Initial commit"
   git remote add origin git@github.com:<your-account>/pr-checks-sandbox.git
   git push -u origin main
   ```

3. 試したいツールをこのリポジトリに入れる。
   - **Aikido**: Dashboard でリポジトリを接続し、Integrations > PR Quality Gating で有効化
   - **Socket**: Socket GitHub App をこのリポジトリにインストール
   - **Dependency Review**: ワークフローが入っているので追加作業なし

4. テスト用 PR を作る。

   ```bash
   bash scripts/create-test-prs.sh
   ```

## 期待される結果

| PR | 追加する依存 | 期待される結果 |
| --- | --- | --- |
| `[TEST] Safe dependency change` | `dayjs@1.11.13` | すべてのチェックが成功 |
| `[TEST] Vulnerable dependency change` | `lodash@4.17.15`（High）、`minimist@1.2.5`（Critical） | 依存チェックが失敗し、脆弱性が報告される |

同じ 2 本の PR で各ツールの表示を並べて比べられます（Socket の Project Report、Aikido のコメント、Dependency Review のサマリーなど）。

## 後片付け

テストが終わったら PR を閉じ、ブランチを削除してください。

```bash
git push origin --delete test/safe-deps test/vulnerable-deps
```
