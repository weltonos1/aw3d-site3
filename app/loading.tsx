export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background">
      <div className="relative w-24 h-24">
        <svg viewBox="0 0 100 100" className="w-full h-full text-cyan-400">
          <defs>
            <linearGradient id="loadingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00D4FF" />
              <stop offset="50%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#00D4FF" />
            </linearGradient>
          </defs>
          <circle
            cx="50" cy="50" r="40"
            fill="none"
            stroke="url(#loadingGrad)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="160 90"
            className="animate-spin"
            style={{ animationDuration: '1.5s' }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-jakarta text-xl font-bold bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
            AW3D
          </span>
        </div>
      </div>
    </div>
  )
}