import { EntryDetail } from "@/types";

interface CategoryStatCardProps {
  entry: EntryDetail;
}

export function CategoryStatCard({ entry }: CategoryStatCardProps) {
  // Format seconds to mm:ss for music
  const formatDuration = (seconds?: number) => {
    if (!seconds) return null;
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-surface-raised bg-surface p-6">
      <h3 className="font-display text-lg font-semibold text-text">Metadata</h3>
      
      <div className="flex flex-col gap-3">
        <div className="flex justify-between border-b border-surface-raised/50 pb-2">
          <span className="text-sm text-text-muted">Release Date</span>
          <span className="font-medium text-text">
            {new Date(entry.releaseDate).toLocaleDateString('en-US', { 
              month: 'short', day: 'numeric', year: 'numeric' 
            })}
          </span>
        </div>
        
        <div className="flex justify-between border-b border-surface-raised/50 pb-2">
          <span className="text-sm text-text-muted">Type</span>
          <span className="font-medium capitalize text-text">{entry.subtype}</span>
        </div>
        
        {entry.category === "music" && entry.durationSeconds && (
          <div className="flex justify-between border-b border-surface-raised/50 pb-2">
            <span className="text-sm text-text-muted">Duration</span>
            <span className="font-medium text-text">{formatDuration(entry.durationSeconds)}</span>
          </div>
        )}
        
        {entry.category === "film" && (
          <>
            {entry.runtimeMinutes && (
              <div className="flex justify-between border-b border-surface-raised/50 pb-2">
                <span className="text-sm text-text-muted">Runtime</span>
                <span className="font-medium text-text">{entry.runtimeMinutes} min</span>
              </div>
            )}
            {entry.genre && (
              <div className="flex justify-between border-b border-surface-raised/50 pb-2">
                <span className="text-sm text-text-muted">Genre</span>
                <span className="font-medium text-text">{entry.genre}</span>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
