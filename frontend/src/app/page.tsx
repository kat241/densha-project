import NavTile from "@/components/NavTile";

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <header className="mb-8">
        <h1 className="text-2xl font-bold">電車SNS</h1>
        <p className="mt-2 text-gray-600">
          Home View
        </p>
      </header>

      <section aria-label="主要ナビゲーション">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <NavTile
            href="/timeline"
            title="タイムライン"
            desc="フォロー中の投稿を確認"
          />
          <NavTile
            href="/search"
            title="検索"
            desc="ユーザー・投稿を探す"
          />
          <NavTile
            href="/profile"
            title="プロフィール"
            desc="自分の情報や設定"
          />
        </div>
      </section>
    </main>
  )
}