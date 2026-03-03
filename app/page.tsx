import { getGamertagAliases } from "./actions";

export const dynamic = "force-dynamic";

export default async function Home() {
  const result = await getGamertagAliases();

  return (
    <div className="flex min-h-screen items-center justify-center p-8 bg-zinc-50 font-sans dark:bg-black">
      <main className="w-full max-w-4xl bg-white dark:bg-zinc-900 rounded-xl shadow-lg overflow-hidden border border-zinc-200 dark:border-zinc-800">
        <div className="p-6 border-b border-zinc-200 dark:border-zinc-800">
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            Gamertag Aliases via Hyperdrive
          </h1>
          <p className="text-sm text-zinc-500 mt-1">
            Data fetched from the database using Drizzle ORM and Next Server Actions.
          </p>
        </div>

        <div className="p-6">
          {!(result as any).success ? (
            <div className="p-4 rounded-md bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400">
              <p className="font-semibold">Error loading data:</p>
              <p className="font-mono text-sm mt-1">{(result as any).error}</p>
            </div>
          ) : (result as any).data && (result as any).data.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-800 text-sm font-medium text-zinc-500 dark:text-zinc-400">
                    <th className="pb-3 pr-4">ID</th>
                    <th className="pb-3 pr-4">Alias</th>
                    <th className="pb-3 pr-4">Canonical</th>
                    <th className="pb-3">Created At</th>
                  </tr>
                </thead>
                <tbody className="text-sm text-zinc-800 dark:text-zinc-200">
                  {(result as any).data.map((row: any) => (
                    <tr key={row.id} className="border-b border-zinc-100 dark:border-zinc-800/50 last:border-0 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                      <td className="py-3 pr-4 font-mono text-xs">{row.id}</td>
                      <td className="py-3 pr-4 font-medium">{row.alias}</td>
                      <td className="py-3 pr-4">{row.canonical}</td>
                      <td className="py-3 text-zinc-500">{new Date(row.createdAt).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-12 text-zinc-500 dark:text-zinc-400">
              <p>No gamertag aliases found in the database.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
