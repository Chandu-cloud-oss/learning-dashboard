import { AlertTriangle } from "lucide-react";

interface ErrorTileProps {
  message?: string;
}

export function ErrorTile({ message }: ErrorTileProps) {
  return (
    <div className="col-span-full bento-card p-8 flex flex-col items-center justify-center text-center min-h-[180px] border-red-900/30">
      <AlertTriangle
        size={28}
        className="text-red-400 mb-3"
        style={{ filter: "drop-shadow(0 0 8px rgba(248,113,113,0.4))" }}
      />
      <p className="text-sm font-medium text-red-300">Could not load courses</p>
      {message && (
        <p className="text-xs text-gray-600 mt-1 max-w-sm font-mono">{message}</p>
      )}
      <p className="text-xs text-gray-600 mt-3">
        Check your Supabase credentials in{" "}
        <code className="text-gray-400 bg-bg-elevated px-1 py-0.5 rounded">.env.local</code>
      </p>
    </div>
  );
}
