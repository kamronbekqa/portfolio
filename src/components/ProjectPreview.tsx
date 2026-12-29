'use client';

interface ProjectPreviewProps {
  id: string;
  label: string;
  featured?: boolean;
}

export function ProjectPreview({ id, label, featured = false }: ProjectPreviewProps) {
  return (
    <div
      className={`relative w-full overflow-hidden bg-[#070C16] border-b border-border-subtle ${
        featured
          ? 'lg:border-b-0 lg:border-r min-h-[290px] sm:min-h-[340px] lg:h-full lg:min-h-[400px] pt-12 pb-6 px-4 sm:pt-12 sm:px-8 sm:pb-8 flex items-center justify-center'
          : 'min-h-[250px] sm:min-h-[270px] pt-12 pb-6 px-4 sm:pt-12 sm:px-6 sm:pb-6 flex items-center justify-center'
      }`}
    >
      {/* Subtle winter blueprint grid + icy ambient wash */}
      <div className="absolute inset-0 bg-dot-grid opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-tr from-[#060A12] via-transparent to-accent/10" />

      {/* Honest stylized label */}
      <span className="absolute top-3 right-3 z-20 px-2.5 py-1 rounded-full text-[9.5px] font-mono uppercase tracking-wider text-text-secondary bg-bg-primary/90 border border-border-subtle backdrop-blur-md">
        {label}
      </span>

      <div className="relative z-10 w-full flex items-center justify-center">
        {id === 'voltmaxhub' && (
          <div className="w-full max-w-md rounded-2xl border border-accent/25 bg-[#0C1423]/95 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)] overflow-hidden transition-transform duration-500 group-hover:scale-[1.025] group-hover:-translate-y-0.5">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-border-subtle bg-white/[0.02]">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-accent/40" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
              </div>
              <span className="text-[10px] font-mono text-accent truncate">voltmaxhub.uz // energy</span>
            </div>

            <div className="p-4 space-y-3">
              {/* Generator energy status metrics */}
              <div className="grid grid-cols-3 gap-2">
                <div className="rounded-xl bg-accent/10 border border-accent/25 p-2.5">
                  <div className="text-[9px] font-mono uppercase text-accent">Power</div>
                  <div className="mt-1 text-xs font-bold text-white">Inverter</div>
                </div>
                <div className="rounded-xl bg-white/[0.03] border border-border-subtle p-2.5">
                  <div className="text-[9px] font-mono uppercase text-text-muted">ORM</div>
                  <div className="mt-1 text-xs font-semibold text-text-primary">Prisma</div>
                </div>
                <div className="rounded-xl bg-white/[0.03] border border-border-subtle p-2.5">
                  <div className="text-[9px] font-mono uppercase text-text-muted">DB</div>
                  <div className="mt-1 text-xs font-semibold text-text-primary truncate">PostgreSQL</div>
                </div>
              </div>

              {/* Stylized Silent Energy Waveform */}
              <div className="rounded-xl bg-bg-primary/70 border border-border-subtle p-3.5">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-xs font-medium text-text-primary">Silent Generator Fleet</span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[9px] text-accent">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-subtle" />
                    LIVE
                  </span>
                </div>
                <div className="grid grid-cols-8 gap-1.5 h-12 items-end">
                  {[42, 68, 54, 88, 74, 96, 66, 82].map((h, i) => (
                    <div
                      key={i}
                      className="rounded-t-sm bg-gradient-to-t from-accent-deep/35 to-accent/90"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 text-[10px] font-mono text-text-secondary">
                <span className="px-2 py-0.5 rounded bg-white/[0.04] border border-border-subtle">Orders</span>
                <span className="px-2 py-0.5 rounded bg-white/[0.04] border border-border-subtle">Verification</span>
                <span className="px-2 py-0.5 rounded bg-white/[0.04] border border-border-subtle">i18n</span>
                <span className="px-2 py-0.5 rounded bg-white/[0.04] border border-border-subtle">OAuth</span>
              </div>
            </div>
          </div>
        )}

        {id === 'pitsamaster' && (
          <div className="w-full max-w-sm rounded-2xl border border-border-strong bg-[#0C1423]/95 shadow-2xl overflow-hidden transition-transform duration-500 group-hover:scale-[1.03]">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-border-subtle bg-white/[0.02]">
              <span className="text-[10px] font-mono text-text-primary">PitsaMaster</span>
              <span className="text-[9px] font-mono text-accent">React · DRF</span>
            </div>
            <div className="p-4 space-y-3">
              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-xl border border-border-subtle bg-white/[0.03] p-3">
                  <div className="h-12 rounded-lg mb-2.5 bg-gradient-to-br from-amber-300/20 via-orange-400/10 to-transparent border border-amber-300/20 flex items-center justify-center">
                    <span className="w-7 h-7 rounded-full border-2 border-amber-300/40 border-dashed" />
                  </div>
                  <div className="text-[11px] font-semibold text-text-primary">Menu Grid</div>
                  <div className="mt-1 h-1.5 w-3/4 rounded bg-white/10" />
                </div>
                <div className="rounded-xl border border-border-subtle bg-white/[0.03] p-3">
                  <div className="h-12 rounded-lg mb-2.5 bg-gradient-to-br from-accent/20 to-transparent border border-accent/25 flex flex-col justify-center gap-1 px-2.5">
                    <span className="h-1.5 w-full rounded bg-accent/40" />
                    <span className="h-1.5 w-2/3 rounded bg-white/20" />
                  </div>
                  <div className="text-[11px] font-semibold text-text-primary">Order Cart</div>
                  <div className="mt-1 h-1.5 w-1/2 rounded bg-white/10" />
                </div>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-bg-primary/65 border border-border-subtle px-3.5 py-2 text-[10px] font-mono text-text-secondary">
                <span>REST API // Endpoints</span>
                <span className="text-accent">200 OK</span>
              </div>
            </div>
          </div>
        )}

        {id === 'coastal-dacha' && (
          <div className="w-full max-w-xs rounded-2xl border border-border-strong bg-[#0C1423]/95 shadow-2xl overflow-hidden transition-transform duration-500 group-hover:scale-[1.03]">
            <div className="h-24 bg-gradient-to-br from-sky-400/20 via-accent-deep/15 to-[#08101E] relative border-b border-border-subtle flex items-end p-4">
              <div className="absolute right-4 top-4 w-11 h-11 rounded-full border border-accent/35 flex items-center justify-center">
                <div className="w-5 h-5 rounded-sm border border-accent-bright/45 rotate-45" />
              </div>
              <div>
                <div className="text-[9px] font-mono uppercase tracking-wider text-accent">Booking System</div>
                <div className="text-sm font-display font-semibold text-white">Coastal Luxury Dacha</div>
              </div>
            </div>
            <div className="p-4 space-y-3">
              <div className="grid grid-cols-7 gap-1">
                {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                  <div
                    key={i}
                    className={`h-7 rounded-md text-[9px] font-mono flex items-center justify-center border ${
                      i >= 3 && i <= 5
                        ? 'bg-accent/20 border-accent/40 text-white'
                        : 'bg-white/[0.025] border-border-subtle text-text-muted'
                    }`}
                  >
                    {d}
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between text-[10px] font-mono text-text-secondary">
                <span>React · R3F · Motion</span>
                <span className="text-accent">MongoDB</span>
              </div>
            </div>
          </div>
        )}

        {id === 'online-course' && (
          <div className="w-full max-w-sm rounded-2xl border border-border-strong bg-[#0C1423]/95 shadow-2xl overflow-hidden transition-transform duration-500 group-hover:scale-[1.03]">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-border-subtle bg-white/[0.02]">
              <span className="text-[10px] font-mono text-text-primary">Django 5 // LMS</span>
              <span className="text-[9px] font-mono text-accent">HTMX + Tailwind</span>
            </div>
            <div className="p-4 grid grid-cols-3 gap-3">
              <div className="col-span-1 space-y-1.5 pr-2 border-r border-border-subtle">
                {['courses', 'users', 'payments', 'admin'].map((m, i) => (
                  <div
                    key={m}
                    className={`px-2 py-1.5 rounded-lg text-[9.5px] font-mono ${
                      i === 0
                        ? 'bg-accent/15 text-accent-bright border border-accent/25'
                        : 'text-text-muted'
                    }`}
                  >
                    {m}
                  </div>
                ))}
              </div>
              <div className="col-span-2 space-y-2">
                {[88, 68, 52].map((w, i) => (
                  <div key={i} className="rounded-xl bg-white/[0.03] border border-border-subtle p-2.5">
                    <div className="h-2 rounded bg-white/20 mb-2" style={{ width: `${w}%` }} />
                    <div className="h-1.5 rounded bg-accent/40" style={{ width: `${Math.max(w - 24, 24)}%` }} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
