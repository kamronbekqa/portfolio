'use client';

interface ProjectPreviewProps {
  id: string;
  label: string;
  featured?: boolean;
}

export function ProjectPreview({ id, label, featured = false }: ProjectPreviewProps) {
  return (
    <div
      className={`relative w-full overflow-hidden bg-[#0B0D13] border-b border-border-subtle ${
        featured
          ? 'lg:border-b-0 lg:border-r min-h-[290px] sm:min-h-[320px] lg:h-full lg:min-h-[380px] pt-11 pb-6 px-4 sm:p-8 flex items-center justify-center'
          : 'min-h-[240px] sm:min-h-[250px] pt-10 pb-5 px-4 sm:p-6 flex items-center justify-center'
      }`}
    >
      {/* Subtle grid + radial highlight */}
      <div className="absolute inset-0 bg-dot-grid opacity-35" />
      <div className="absolute inset-0 bg-gradient-to-tr from-[#08090D] via-transparent to-accent/10" />

      {/* Honest stylized mockup badge */}
      <span className="absolute top-3 right-3 z-20 px-2.5 py-1 rounded-full text-[9.5px] font-mono uppercase tracking-wider text-text-secondary bg-bg-primary/90 border border-border-subtle backdrop-blur-md">
        {label}
      </span>

      {/* Bespoke Domain-Matched UI Previews */}
      <div className="relative z-10 w-full flex items-center justify-center">
        {id === 'voltmaxhub' && (
          <div className="w-full max-w-md rounded-xl border border-white/10 bg-[#10131C]/95 shadow-2xl overflow-hidden transition-transform duration-500 group-hover:scale-[1.03] group-hover:-translate-y-0.5">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/5 bg-white/[0.02]">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
              </div>
              <span className="text-[10px] font-mono text-accent-bright truncate">voltmaxhub // rental</span>
            </div>
            <div className="p-3.5 sm:p-4 space-y-3">
              <div className="grid grid-cols-3 gap-2">
                <div className="rounded-lg bg-white/[0.03] border border-white/5 p-2.5">
                  <div className="text-[9px] font-mono uppercase text-text-muted">Auth</div>
                  <div className="mt-1 text-[11px] font-semibold text-accent-cool truncate">OAuth / JWT</div>
                </div>
                <div className="rounded-lg bg-white/[0.03] border border-white/5 p-2.5">
                  <div className="text-[9px] font-mono uppercase text-text-muted">ORM</div>
                  <div className="mt-1 text-[11px] font-semibold text-text-primary truncate">Prisma</div>
                </div>
                <div className="rounded-lg bg-accent/15 border border-accent/30 p-2.5">
                  <div className="text-[9px] font-mono uppercase text-accent-bright">DB</div>
                  <div className="mt-1 text-[11px] font-semibold text-white truncate">PostgreSQL</div>
                </div>
              </div>
              <div className="rounded-lg bg-white/[0.025] border border-white/5 p-3">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-xs font-medium text-text-primary">Station Power Module</span>
                  <span className="w-2 h-2 rounded-full bg-accent-cool animate-pulse-subtle" />
                </div>
                <div className="grid grid-cols-6 gap-1.5 h-10 items-end">
                  {[55, 82, 68, 94, 76, 88].map((h, i) => (
                    <div
                      key={i}
                      className="rounded-sm bg-gradient-to-t from-accent/40 to-accent-bright/90"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-mono text-text-secondary">
                <span className="px-2 py-0.5 rounded bg-white/5 border border-white/5">User</span>
                <span className="px-2 py-0.5 rounded bg-white/5 border border-white/5">Order</span>
                <span className="px-2 py-0.5 rounded bg-white/5 border border-white/5">Verification</span>
                <span className="px-2 py-0.5 rounded bg-white/5 border border-white/5">i18n</span>
              </div>
            </div>
          </div>
        )}

        {id === 'pitsamaster' && (
          <div className="w-full max-w-xs rounded-xl border border-white/10 bg-[#10131C]/95 shadow-2xl overflow-hidden transition-transform duration-500 group-hover:scale-[1.03]">
            <div className="flex items-center justify-between px-3.5 py-2 border-b border-white/5 bg-white/[0.02]">
              <span className="text-[10px] font-mono text-text-secondary">PitsaMaster</span>
              <span className="text-[9px] font-mono text-accent-bright">REST API</span>
            </div>
            <div className="p-3.5 space-y-2.5">
              <div className="grid grid-cols-2 gap-2">
                {['Menu Catalog', 'Order Flow'].map((item, i) => (
                  <div key={item} className="rounded-lg border border-white/5 bg-white/[0.03] p-2.5">
                    <div
                      className={`h-8 rounded-md mb-2 ${
                        i === 0
                          ? 'bg-gradient-to-br from-amber-500/25 via-orange-500/15 to-transparent border border-amber-400/20'
                          : 'bg-gradient-to-br from-accent/25 to-transparent border border-accent/20'
                      }`}
                    />
                    <div className="text-[10px] font-medium text-text-primary">{item}</div>
                    <div className="mt-1 h-1.5 w-2/3 rounded bg-white/10" />
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between rounded-lg bg-white/[0.03] border border-white/5 px-3 py-2">
                <span className="text-[10px] text-text-secondary font-mono">React → Django DRF</span>
                <span className="w-1.5 h-1.5 rounded-full bg-accent-cool" />
              </div>
            </div>
          </div>
        )}

        {id === 'coastal-dacha' && (
          <div className="w-full max-w-xs rounded-xl border border-white/10 bg-[#10131C]/95 shadow-2xl overflow-hidden transition-transform duration-500 group-hover:scale-[1.03]">
            <div className="h-20 bg-gradient-to-br from-cyan-500/20 via-accent/15 to-[#0D1018] relative border-b border-white/5 flex items-end p-3">
              <div className="absolute right-3 top-3 w-12 h-12 rounded-full border border-cyan-400/25 flex items-center justify-center">
                <div className="w-6 h-6 rounded-full border border-accent/40 rotate-45" />
              </div>
              <div>
                <div className="text-[9px] font-mono uppercase text-cyan-300">Booking UI</div>
                <div className="text-xs font-semibold text-white">Coastal Luxury Dacha</div>
              </div>
            </div>
            <div className="p-3.5 space-y-2">
              <div className="grid grid-cols-5 gap-1">
                {['M', 'T', 'W', 'T', 'F'].map((d, i) => (
                  <div
                    key={i}
                    className={`h-7 rounded text-[9px] font-mono flex items-center justify-center border ${
                      i === 2 || i === 3
                        ? 'bg-accent/20 border-accent/40 text-white'
                        : 'bg-white/[0.025] border-white/5 text-text-muted'
                    }`}
                  >
                    {d}
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between text-[10px] font-mono text-text-secondary pt-1">
                <span>R3F · Motion</span>
                <span className="text-accent-bright">MongoDB</span>
              </div>
            </div>
          </div>
        )}

        {id === 'online-course' && (
          <div className="w-full max-w-xs rounded-xl border border-white/10 bg-[#10131C]/95 shadow-2xl overflow-hidden transition-transform duration-500 group-hover:scale-[1.03]">
            <div className="flex items-center justify-between px-3.5 py-2 border-b border-white/5 bg-white/[0.02]">
              <span className="text-[10px] font-mono text-text-secondary">LMS // Django 5</span>
              <span className="text-[9px] font-mono text-accent-cool">HTMX</span>
            </div>
            <div className="p-3.5 grid grid-cols-3 gap-2">
              <div className="col-span-1 space-y-1.5 pr-1 border-r border-white/5">
                {['courses', 'users', 'payments', 'admin'].map((m, i) => (
                  <div
                    key={m}
                    className={`px-1.5 py-1 rounded text-[9px] font-mono ${
                      i === 0 ? 'bg-accent/15 text-accent-bright' : 'text-text-muted'
                    }`}
                  >
                    {m}
                  </div>
                ))}
              </div>
              <div className="col-span-2 space-y-2 pl-1">
                {[82, 60, 44].map((w, i) => (
                  <div key={i} className="rounded-md bg-white/[0.03] border border-white/5 p-2">
                    <div className="h-1.5 rounded bg-white/15 mb-1.5" style={{ width: `${w}%` }} />
                    <div className="h-1 rounded bg-accent/35" style={{ width: `${Math.max(w - 22, 24)}%` }} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {id === 'portfolio' && (
          <div className="w-full max-w-xs rounded-xl border border-accent/30 bg-[#08090D] shadow-2xl overflow-hidden transition-transform duration-500 group-hover:scale-[1.03]">
            <div className="flex items-center justify-between px-3.5 py-2 border-b border-white/5">
              <span className="text-[10px] font-display font-bold text-white">KQ</span>
              <div className="flex gap-1.5">
                <span className="px-1.5 py-0.5 rounded bg-accent/20 text-[8px] font-mono text-accent-bright">UZ</span>
                <span className="px-1.5 py-0.5 rounded bg-white/5 text-[8px] font-mono text-text-muted">EN</span>
                <span className="px-1.5 py-0.5 rounded bg-white/5 text-[8px] font-mono text-text-muted">RU</span>
              </div>
            </div>
            <div className="p-4">
              <div className="h-2.5 w-20 rounded bg-accent/30 mb-2" />
              <div className="h-4 w-44 rounded bg-gradient-to-r from-white/90 to-accent/70 mb-2" />
              <div className="h-2 w-32 rounded bg-white/15 mb-4" />
              <div className="grid grid-cols-3 gap-1.5">
                <div className="h-8 rounded bg-white/[0.04] border border-white/5" />
                <div className="h-8 rounded bg-accent/10 border border-accent/25" />
                <div className="h-8 rounded bg-white/[0.04] border border-white/5" />
              </div>
            </div>
          </div>
        )}

        {id === 'music-player' && (
          <div className="w-full max-w-xs rounded-xl border border-white/10 bg-[#10131C]/95 shadow-2xl overflow-hidden transition-transform duration-500 group-hover:scale-[1.03] p-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent/40 to-cyan-400/20 border border-white/10 flex items-center justify-center">
                <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <div className="flex-1 space-y-1.5">
                <div className="h-2 w-24 rounded bg-white/75" />
                <div className="h-1.5 w-16 rounded bg-white/25" />
              </div>
            </div>
            <div className="flex items-center justify-between gap-1 h-10 mb-3">
              {[25, 55, 80, 40, 95, 65, 50, 88, 35, 72, 60, 42, 78, 30].map((h, i) => (
                <div
                  key={i}
                  className={`flex-1 rounded-full ${
                    i < 8 ? 'bg-accent-bright/80' : 'bg-white/15'
                  }`}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <div className="h-1 w-full rounded-full bg-white/10 overflow-hidden">
              <div className="h-full w-3/5 rounded-full bg-gradient-to-r from-accent to-accent-cool" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
