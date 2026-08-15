type Props = {
  showDbInfo?: boolean;
};

export default function RedisStatus({ showDbInfo = true }: Props) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2 bg-[#1b2623] text-green-400 px-4 py-3 rounded-xl text-sm font-medium border border-green-500/10">
        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shrink-0 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
        Connected
      </div>

      {showDbInfo && (
        <div className="px-2">
          <p className="text-xs text-gray-500 font-mono tracking-wider">
            Redis: localhost:6379
          </p>
        </div>
      )}
    </div>
  );
}
