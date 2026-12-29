import { useEffect, useMemo, useState } from 'react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { kinematics1D, projectileMetrics } from '../../../lib/statsPhysicsEval';

type Mode = 'graphs' | 'glbb' | 'projectile' | 'circular';

export function KinematicsLab({ initialMode }: { initialMode?: string }) {
  const resolveMode = (m?: string): Mode =>
    m === 'glbb' || m === 'projectile' || m === 'circular' ? m : 'graphs';

  const [mode, setMode] = useState<Mode>(() => resolveMode(initialMode));
  useEffect(() => {
    setMode(resolveMode(initialMode));
  }, [initialMode]);

  // 1D Kinematics state (SI)
  const [x0, setX0] = useState(0);
  const [v0, setV0] = useState(12);
  const [acc, setAcc] = useState(-4);
  const [tObs, setTObs] = useState(5);

  // Projectile state (SI)
  const [projV0, setProjV0] = useState(20);
  const [projAngle, setProjAngle] = useState(30);
  const [projG, setProjG] = useState(10);

  // Circular motion state (SI)
  const [radius, setRadius] = useState(0.5);
  const [omega, setOmega] = useState(4);
  const [alpha, setAlpha] = useState(2);

  const tMax = 6;
  const current = useMemo(() => kinematics1D(x0, v0, acc, tObs), [x0, v0, acc, tObs]);

  const seriesData = useMemo(() => {
    const pts: { t: number; x: number; v: number; a: number }[] = [];
    for (let i = 0; i <= 24; i++) {
      const t = Number((i * (tMax / 24)).toFixed(2));
      const res = kinematics1D(x0, v0, acc, t);
      pts.push({
        t,
        x: Number(res.position.toFixed(2)),
        v: Number(res.velocity.toFixed(2)),
        a: Number(res.acceleration.toFixed(2)),
      });
    }
    return pts;
  }, [x0, v0, acc]);

  const proj = useMemo(
    () => projectileMetrics(projV0, projAngle, projG, 0),
    [projV0, projAngle, projG]
  );

  const projGeom = useMemo(() => {
    const pts: string[] = [];
    const maxR = Math.max(10, proj.range * 1.12);
    const maxH = Math.max(2, proj.maxHeight * 1.25);
    const steps = 40;
    const toSx = (x: number) => 35 + (x / maxR) * 320;
    const toSy = (y: number) => 165 - Math.max(0, y / maxH) * 125;
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * proj.timeOfFlight;
      const x = proj.vx * t;
      const y = proj.vy0 * t - 0.5 * projG * t * t;
      pts.push(`${toSx(x).toFixed(1)},${toSy(y).toFixed(1)}`);
    }
    return {
      path: pts.join(' '),
      peakX: toSx(proj.range / 2),
      peakY: toSy(proj.maxHeight),
      landX: toSx(proj.range),
    };
  }, [proj, projG]);

  const circV = omega * radius;
  const circAc = omega * omega * radius;
  const circAt = alpha * radius;
  const circATotal = Math.sqrt(circAc * circAc + circAt * circAt);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-200 pb-3">
        {[
          { id: 'graphs' as const, label: 'Grafik x(t), v(t), a(t)' },
          { id: 'glbb' as const, label: 'GLBB & Balik Arah' },
          { id: 'projectile' as const, label: 'Gerak Parabola 2D' },
          { id: 'circular' as const, label: 'Gerak Melingkar' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setMode(t.id)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              mode === t.id
                ? 'bg-[#0D9488] text-white'
                : 'bg-slate-50 text-slate-600 hover:text-slate-900 border border-slate-200'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {(mode === 'graphs' || mode === 'glbb') && (
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-3">
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                { key: 'x', title: 'Posisi x(t) [m]', color: '#38A39B' },
                { key: 'v', title: 'Kecepatan v(t) [m/s]', color: '#5B8DEF' },
                { key: 'a', title: 'Percepatan a(t) [m/s²]', color: '#D49A4F' },
              ].map((cfg) => (
                <div key={cfg.key} className="h-44 rounded-xl border border-slate-200 bg-[#F8FAFC] p-2.5">
                  <div className="mb-1 text-[11px] font-semibold" style={{ color: cfg.color }}>
                    {cfg.title}
                  </div>
                  <ResponsiveContainer width="100%" height="84%">
                    <LineChart data={seriesData} margin={{ top: 4, right: 6, left: -24, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                      <XAxis dataKey="t" tick={{ fontSize: 9, fill: '#64748B' }} />
                      <YAxis tick={{ fontSize: 9, fill: '#64748B' }} />
                      <ReferenceLine y={0} stroke="#CBD5E1" />
                      <ReferenceLine x={tObs} stroke="#9AA8BC" strokeDasharray="3 3" />
                      <Tooltip
                        contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#CBD5E1', color: '#0F172A', fontSize: 11 }}
                      />
                      <Line type="monotone" dataKey={cfg.key} stroke={cfg.color} strokeWidth={2} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
              <div className="rounded-lg border border-slate-200 bg-white p-3">
                <div className="text-slate-500">Posisi x({tObs}s)</div>
                <div className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-[#0F766E]">
                  {current.position.toFixed(1)} m
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-3">
                <div className="text-slate-500">Perpindahan Δx</div>
                <div className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-slate-900">
                  {current.displacement >= 0 ? '+' : ''}
                  {current.displacement.toFixed(1)} m
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-3">
                <div className="text-slate-500">Jarak Tempuh Total</div>
                <div className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-[#B45309]">
                  {current.distanceTraveled.toFixed(1)} m
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-3">
                <div className="text-slate-500">Kecepatan v({tObs}s)</div>
                <div className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-[#1D4ED8]">
                  {current.velocity.toFixed(1)} m/s
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3 text-xs">
            <div className="font-semibold text-slate-900">Parameter Gerak 1D (Satuan SI)</div>
            <label className="block space-y-1">
              <span className="text-slate-600">
                Posisi Awal x₀: <strong className="font-mono text-slate-900">{x0} m</strong>
              </span>
              <input type="range" min={-10} max={10} step={2} value={x0} onChange={(e) => setX0(Number(e.target.value))} className="w-full accent-[#38A39B]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">
                Kecepatan Awal v₀: <strong className="font-mono text-slate-900">{v0} m/s</strong>
              </span>
              <input type="range" min={-12} max={16} step={2} value={v0} onChange={(e) => setV0(Number(e.target.value))} className="w-full accent-[#5B8DEF]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">
                Percepatan a: <strong className="font-mono text-slate-900">{acc} m/s²</strong>
              </span>
              <input type="range" min={-6} max={6} step={1} value={acc} onChange={(e) => setAcc(Number(e.target.value))} className="w-full accent-[#D49A4F]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">
                Waktu Pengamatan t: <strong className="font-mono text-slate-900">{tObs.toFixed(1)} s</strong>
              </span>
              <input type="range" min={0.5} max={6} step={0.5} value={tObs} onChange={(e) => setTObs(Number(e.target.value))} className="w-full accent-[#38A39B]" />
            </label>
            <div className="rounded-lg border border-slate-200 bg-white p-2.5 text-[11px] text-slate-600 leading-relaxed">
              {current.turnedAround && current.turnTime !== null ? (
                <span>
                  <strong className="text-[#B45309]">Berbalik arah</strong> di t = {current.turnTime.toFixed(2)} s! Perpindahan ({current.displacement.toFixed(1)} m) lebih kecil dari jarak tempuh ({current.distanceTraveled.toFixed(1)} m).
                </span>
              ) : (
                <span>Arah gerak tidak berbalik pada [0, {tObs}s], sehingga |Δx| = jarak tempuh.</span>
              )}
            </div>
          </div>
        </div>
      )}

      {mode === 'projectile' && (
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3">
            <svg viewBox="0 0 380 185" className="w-full h-auto" role="img" aria-label="Lintasan gerak parabola 2D">
              <line x1="30" y1="165" x2="365" y2="165" stroke="#64748B" strokeWidth="1.5" />
              <line x1="35" y1="20" x2="35" y2="170" stroke="#64748B" strokeWidth="1.5" />
              <line
                x1={projGeom.peakX}
                y1={projGeom.peakY}
                x2={projGeom.peakX}
                y2="165"
                stroke="#D97706"
                strokeWidth="1.2"
                strokeDasharray="3 3"
                opacity="0.7"
              />
              <polyline points={projGeom.path} fill="none" stroke="#38A39B" strokeWidth="2.8" />
              <circle cx={projGeom.peakX} cy={projGeom.peakY} r="4" fill="#B45309" />
              <circle cx={projGeom.landX} cy="165" r="3.5" fill="#38A39B" />
              <text x="42" y="24" fontSize="11" fill="#0F766E">
                H_max = {proj.maxHeight.toFixed(2)} m · R = {proj.range.toFixed(2)} m
              </text>
              <text x="345" y="179" fontSize="10" fill="#64748B" textAnchor="end">
                x [m]
              </text>
            </svg>
            <div className="grid grid-cols-4 gap-2 text-xs">
              <div className="rounded bg-slate-50 p-2.5">
                <div className="text-slate-500">v_x (konstan)</div>
                <div className="font-mono font-semibold text-slate-900">{proj.vx.toFixed(2)} m/s</div>
              </div>
              <div className="rounded bg-slate-50 p-2.5">
                <div className="text-slate-500">v_y0</div>
                <div className="font-mono font-semibold text-slate-900">{proj.vy0.toFixed(2)} m/s</div>
              </div>
              <div className="rounded bg-slate-50 p-2.5">
                <div className="text-slate-500">Waktu Udara</div>
                <div className="font-mono font-semibold text-[#0F766E]">{proj.timeOfFlight.toFixed(2)} s</div>
              </div>
              <div className="rounded bg-slate-50 p-2.5">
                <div className="text-slate-500">Jangkauan R</div>
                <div className="font-mono font-semibold text-[#B45309]">{proj.range.toFixed(2)} m</div>
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3 text-xs">
            <div className="font-semibold text-slate-900">Peluncuran Proyektil</div>
            <label className="block space-y-1">
              <span className="text-slate-600">Laju Awal v₀: <strong className="font-mono text-slate-900">{projV0} m/s</strong></span>
              <input type="range" min={10} max={40} step={2} value={projV0} onChange={(e) => setProjV0(Number(e.target.value))} className="w-full accent-[#38A39B]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Sudut Elevasi θ: <strong className="font-mono text-slate-900">{projAngle}°</strong></span>
              <input type="range" min={15} max={75} step={5} value={projAngle} onChange={(e) => setProjAngle(Number(e.target.value))} className="w-full accent-[#38A39B]" />
            </label>
            <div className="flex items-center gap-2 pt-1">
              <span className="text-slate-600">Gravitasi g:</span>
              {[9.8, 10].map((gVal) => (
                <button
                  key={gVal}
                  type="button"
                  onClick={() => setProjG(gVal)}
                  className={`rounded px-2.5 py-1 font-mono text-xs ${
                    projG === gVal
                      ? 'bg-[#0D9488] text-white font-semibold'
                      : 'bg-white text-slate-600 border border-slate-200'
                  }`}
                >
                  {gVal} m/s²
                </button>
              ))}
            </div>
            <p className="text-slate-600 leading-relaxed">
              Sudut 45° memaksimalkan jangkauan horizontal di tanah datar, sementara di puncak lintasan v_y = 0 tetapi v_x = {proj.vx.toFixed(1)} m/s tetap bekerja.
            </p>
          </div>
        </div>
      )}

      {mode === 'circular' && (
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 flex flex-col sm:flex-row items-center gap-6">
            <svg viewBox="0 0 180 180" className="w-44 h-44 shrink-0" role="img" aria-label="Vektor kecepatan dan percepatan gerak melingkar">
              <circle cx="90" cy="90" r="60" fill="none" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="4 4" />
              <circle cx="90" cy="90" r="3.5" fill="#475569" />
              <circle cx="150" cy="90" r="7" fill="#38A39B" />
              {/* Centripetal acceleration inward */}
              <line x1="150" y1="90" x2="108" y2="90" stroke="#D97706" strokeWidth="3" />
              <text x="116" y="82" fontSize="10" fill="#B45309">a_c</text>
              {/* Tangential velocity upward */}
              <line x1="150" y1="90" x2="150" y2="38" stroke="#5B8DEF" strokeWidth="3" />
              <text x="155" y="48" fontSize="10" fill="#1D4ED8">v_t</text>
            </svg>
            <div className="grid grid-cols-2 gap-3 w-full text-xs">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">Laju Tangensial (v = ωr)</div>
                <div className="mt-1 font-mono text-sm font-semibold text-[#1D4ED8]">{circV.toFixed(2)} m/s</div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">Sentripetal (a_c = ω²r)</div>
                <div className="mt-1 font-mono text-sm font-semibold text-[#B45309]">{circAc.toFixed(2)} m/s²</div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">Tangensial (a_t = αr)</div>
                <div className="mt-1 font-mono text-sm font-semibold text-slate-900">{circAt.toFixed(2)} m/s²</div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">Percepatan Total</div>
                <div className="mt-1 font-mono text-sm font-semibold text-[#0F766E]">{circATotal.toFixed(2)} m/s²</div>
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3 text-xs">
            <div className="font-semibold text-slate-900">Parameter Rotasi (Enrichment)</div>
            <label className="block space-y-1">
              <span className="text-slate-600">Jari-jari r: <strong className="font-mono text-slate-900">{radius.toFixed(1)} m</strong></span>
              <input type="range" min={0.2} max={2} step={0.1} value={radius} onChange={(e) => setRadius(Number(e.target.value))} className="w-full accent-[#38A39B]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Kecepatan Sudut ω: <strong className="font-mono text-slate-900">{omega} rad/s</strong></span>
              <input type="range" min={1} max={10} step={0.5} value={omega} onChange={(e) => setOmega(Number(e.target.value))} className="w-full accent-[#38A39B]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Percepatan Sudut α: <strong className="font-mono text-slate-900">{alpha} rad/s²</strong></span>
              <input type="range" min={0} max={6} step={0.5} value={alpha} onChange={(e) => setAlpha(Number(e.target.value))} className="w-full accent-[#D49A4F]" />
            </label>
          </div>
        </div>
      )}
    </div>
  );
}
