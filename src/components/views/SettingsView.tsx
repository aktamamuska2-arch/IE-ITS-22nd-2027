import { useState } from 'react';
import { Award, CalendarPlus, Download, Trash2 } from 'lucide-react';
import type { AcademyState, ScheduleItem, WorldId } from '../../types/academy';
import { ACHIEVEMENTS, WORLDS, WORLD_MAP } from '../../data/worlds';
import { getTopicsByWorld } from '../../data/curriculum';
import { formatDateID, getJakartaDateString } from '../../lib/date';

interface SettingsViewProps {
  state: AcademyState;
  onUpdateProfile: (patch: Partial<AcademyState['profile']>) => void;
  onAddScheduleItem: (item: ScheduleItem) => void;
  onDeleteScheduleItem: (id: string) => void;
  onUpdateScheduleStatus: (id: string, status: ScheduleItem['status']) => void;
  onResetAllData: () => void;
  onImportState: (next: AcademyState) => void;
}

export function SettingsView({
  state,
  onUpdateProfile,
  onAddScheduleItem,
  onDeleteScheduleItem,
  onUpdateScheduleStatus,
  onResetAllData,
  onImportState,
}: SettingsViewProps) {
  const [nameInput, setNameInput] = useState(state.profile.name);
  const [goalInput, setGoalInput] = useState(state.profile.dailyGoalMinutes);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [savedNotice, setSavedNotice] = useState('');

  const [date, setDate] = useState(getJakartaDateString());
  const [worldId, setWorldId] = useState<WorldId>('math');
  const worldTopics = getTopicsByWorld(worldId);
  const [topicId, setTopicId] = useState(worldTopics[0]?.id ?? 'math-01');
  const [duration, setDuration] = useState(45);
  const [priority, setPriority] = useState<'high' | 'medium' | 'low'>('high');

  const handleWorldChange = (nextW: WorldId) => {
    setWorldId(nextW);
    const list = getTopicsByWorld(nextW);
    if (list[0]) setTopicId(list[0].id);
  };

  const handleAddSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    const topic = worldTopics.find((t) => t.id === topicId) ?? worldTopics[0];
    if (!topic) return;
    onAddScheduleItem({
      id: `sch-${Date.now()}`,
      date,
      worldId,
      topicId: topic.id,
      lessonId: topic.lessons[0]?.id,
      lessonTitle: topic.title,
      durationMinutes: duration,
      priority,
      status: 'pending',
      progressPct: 0,
      isUserDefined: true,
      activityKind: 'learning',
      competencyGoal: `Target penguasaan topik ${topic.title}.`,
    });
    setSavedNotice('Agenda berhasil ditambahkan ke jadwal.');
    window.setTimeout(() => setSavedNotice(''), 2500);
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ie-its-academy-backup-${getJakartaDateString()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as AcademyState;
        if (parsed && parsed.profile && parsed.mastery) {
          onImportState(parsed);
          setSavedNotice('Data cadangan berhasil dipulihkan.');
        }
      } catch {
        setSavedNotice('File backup tidak valid.');
      }
    };
    reader.readAsText(file);
  };

  const sortedSchedule = [...state.schedule].sort((a, b) => a.date.localeCompare(b.date));

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div className="rounded-2xl border border-[#BFDBFE] bg-gradient-to-r from-[#EAF2FF] via-[#F2F6FF] to-[#FEF3C7]/60 p-5 sm:p-6 shadow-xs space-y-2">
        <div className="text-xs font-bold text-[#1D4ED8]">Preferensi &amp; Agenda Pribadi</div>
        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
          Profil, Jadwal &amp; Pengaturan
        </h2>
        <p className="text-sm text-slate-700">
          Jadwal di sini tersinkronisasi langsung dengan tab Kalender dan Agenda Belajar Hari Ini.
        </p>
      </div>

      {savedNotice && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
          {savedNotice}
        </div>
      )}

      {/* Profile */}
      <section className="overflow-hidden rounded-2xl border border-[#CBD8EC] bg-white shadow-xs">
        <div className="border-b border-[#D5E3F7] bg-[#EEF4FD] px-6 py-4">
          <h3 className="text-xl font-extrabold text-slate-900">Profil Peserta</h3>
        </div>
        <div className="p-6 space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5 text-xs font-semibold text-slate-600">
            Nama Panggilan
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#2563EB] focus:bg-white focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-xs font-semibold text-slate-600">
            Target Durasi Harian (menit)
            <input
              type="number"
              min={15}
              max={480}
              value={goalInput}
              onChange={(e) => setGoalInput(Number(e.target.value))}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-sm text-slate-900 focus:border-[#2563EB] focus:bg-white focus:outline-none"
            />
          </label>
        </div>
        <button
          type="button"
          onClick={() => {
            onUpdateProfile({ name: nameInput.trim() || 'Pejuang IE ITS', dailyGoalMinutes: goalInput });
            setSavedNotice('Profil tersimpan.');
            window.setTimeout(() => setSavedNotice(''), 2500);
          }}
          className="rounded-xl bg-[#2563EB] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#1D4ED8] transition-colors shadow-xs"
        >
          Simpan Profil
        </button>
        </div>
      </section>

      {/* Manual Schedule Editor */}
      <section className="overflow-hidden rounded-2xl border border-[#CBD8EC] bg-white shadow-xs">
        <div className="border-b border-[#D5E3F7] bg-[#EEF4FD] px-6 py-4">
          <h3 className="text-xl font-extrabold text-slate-900">Kelola Jadwal Persiapan IE ITS</h3>
        </div>
        <div className="p-6 space-y-5">
        <form onSubmit={handleAddSchedule} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5 items-end">
          <label className="flex flex-col gap-1.5 text-xs font-semibold text-slate-600">
            Tanggal
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs text-slate-900 focus:border-[#2563EB] focus:bg-white focus:outline-none"
              required
            />
          </label>
          <label className="flex flex-col gap-1.5 text-xs font-semibold text-slate-600">
            Dunia
            <select
              value={worldId}
              onChange={(e) => handleWorldChange(e.target.value as WorldId)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs text-slate-900 focus:border-[#2563EB] focus:bg-white focus:outline-none"
            >
              {WORLDS.map((w) => (
                <option key={w.id} value={w.id}>{w.shortLabel}</option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1.5 text-xs font-semibold text-slate-600">
            Topik
            <select
              value={topicId}
              onChange={(e) => setTopicId(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs text-slate-900 focus:border-[#2563EB] focus:bg-white focus:outline-none"
            >
              {worldTopics.map((t) => (
                <option key={t.id} value={t.id}>{t.title}</option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1.5 text-xs font-semibold text-slate-600">
            Durasi &amp; Prioritas
            <div className="flex gap-1.5">
              <input
                type="number"
                min={10}
                max={240}
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                className="w-16 rounded-xl border border-slate-200 bg-slate-50 px-2 py-2 font-mono text-xs text-slate-900 focus:border-[#2563EB] focus:bg-white focus:outline-none"
              />
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as 'high' | 'medium' | 'low')}
                className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-1.5 py-2 text-xs text-slate-900 focus:border-[#2563EB] focus:bg-white focus:outline-none"
              >
                <option value="high">Tinggi</option>
                <option value="medium">Sedang</option>
                <option value="low">Rendah</option>
              </select>
            </div>
          </label>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#16A34A] px-3 py-2 text-xs font-bold text-white hover:bg-[#15803D] whitespace-nowrap shadow-xs"
          >
            <CalendarPlus className="h-3.5 w-3.5" />
            Tambah
          </button>
        </form>

        {sortedSchedule.length === 0 ? (
          <p className="text-xs text-slate-500 pt-2">
            Belum ada agenda terjadwal. Tambahkan sesi belajar sesuai rencana harian Anda.
          </p>
        ) : (
          <div className="divide-y divide-slate-100 border-t border-slate-200 pt-2">
            {sortedSchedule.map((item) => (
              <div key={item.id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-xs">
                <div>
                  <span className="font-mono text-slate-500">{formatDateID(item.date, false)}</span>
                  <span className="mx-2 text-slate-300">·</span>
                  <span className="font-bold" style={{ color: WORLD_MAP[item.worldId].color }}>
                    {WORLD_MAP[item.worldId].shortLabel}
                  </span>
                  <span className="mx-2 text-slate-300">·</span>
                  <span className="font-semibold text-slate-900">{item.lessonTitle}</span>
                  <span className="ml-2 font-mono text-slate-500">({item.durationMinutes} mnt)</span>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    aria-label={`Status jadwal ${item.lessonTitle}`}
                    value={item.status}
                    onChange={(e) =>
                      onUpdateScheduleStatus(item.id, e.target.value as ScheduleItem['status'])
                    }
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-medium text-slate-800"
                  >
                    <option value="pending">Belum Dimulai</option>
                    <option value="in_progress">Berjalan</option>
                    <option value="done">Selesai</option>
                  </select>
                  <button
                    type="button"
                    aria-label={`Hapus jadwal ${item.lessonTitle}`}
                    onClick={() => onDeleteScheduleItem(item.id)}
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-colors"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
        </div>
      </section>

      {/* Achievements */}
      <section className="overflow-hidden rounded-2xl border border-[#CBD8EC] bg-white shadow-xs">
        <div className="flex items-center gap-2 border-b border-[#D5E3F7] bg-[#EEF4FD] px-6 py-4 text-xl font-extrabold text-slate-900">
          <Award className="h-5 w-5 text-amber-500" />
          Pencapaian
        </div>
        <div className="p-6">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 text-xs">
          {ACHIEVEMENTS.map((ach) => {
            const unlocked = state.profile.unlockedAchievements.includes(ach.id);
            return (
              <div
                key={ach.id}
                className={`rounded-xl border p-4 ${
                  unlocked
                    ? 'border-[#86EFAC] bg-[#DCFCE7] text-emerald-950'
                    : 'border-[#CBD8EC] bg-[#EEF4FC] text-slate-700'
                }`}
              >
                <div className="font-bold text-slate-900">{ach.title}</div>
                <p className="mt-1 text-[11px] leading-relaxed">{ach.description}</p>
                <div className="mt-2.5 font-mono text-[10px] font-semibold">
                  {unlocked ? 'Terbuka' : `Syarat: ${ach.criteria}`}
                </div>
              </div>
            );
          })}
        </div>
        </div>
      </section>

      {/* Backup & Reset */}
      <section className="overflow-hidden rounded-2xl border border-[#CBD8EC] bg-white shadow-xs">
        <div className="border-b border-[#D5E3F7] bg-[#EEF4FD] px-6 py-4">
          <h3 className="text-xl font-extrabold text-slate-900">Penyimpanan Data &amp; Reset</h3>
        </div>
        <div className="p-6 space-y-4">
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 shadow-2xs"
          >
            <Download className="h-3.5 w-3.5" />
            Unduh Backup JSON
          </button>
          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 shadow-2xs">
            Pulihkan Backup
            <input type="file" accept="application/json" onChange={handleImport} className="sr-only" />
          </label>
          <button
            type="button"
            onClick={() => setShowResetConfirm(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Reset Semua Data
          </button>
        </div>

        {showResetConfirm && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 space-y-3 text-xs">
            <p className="font-semibold text-rose-900">
              Tindakan ini akan menghapus seluruh progres, riwayat latihan, jadwal, dan skor ujian dari penyimpanan lokal. Yakin ingin melanjutkan?
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetAllData();
                  setShowResetConfirm(false);
                  setSavedNotice('Semua data berhasil direset.');
                }}
                className="rounded-xl bg-rose-600 px-3.5 py-1.5 font-bold text-white hover:bg-rose-700"
              >
                Ya, Hapus Semua
              </button>
              <button
                type="button"
                onClick={() => setShowResetConfirm(false)}
                className="rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 font-semibold text-slate-700 hover:bg-slate-50"
              >
                Batal
              </button>
            </div>
          </div>
        )}
        </div>
      </section>
    </div>
  );
}
