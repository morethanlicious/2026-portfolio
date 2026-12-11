import React, { useState } from 'react';
import {
  Award,
  Briefcase,
  Cloud,
  CloudOff,
  Image as ImageIcon,
  Loader2,
  LogOut,
  Plus,
  RotateCcw,
  Save,
  Sparkles,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { useCMS } from '../../context/CMSContext';
import { uploadImageAsset } from '../../lib/apiClient';
import { CertificationItem, ExperienceItem, ProjectItem } from '../../types/portfolio';

type AdminTab = 'projects' | 'work' | 'organizations' | 'certifications';

const GRADIENT_OPTIONS = [
  { label: 'Ocean Blue', value: 'from-blue-500/30 via-indigo-500/20 to-slate-900' },
  { label: 'Emerald Teal', value: 'from-emerald-500/25 via-teal-500/15 to-slate-900' },
  { label: 'Warm Amber', value: 'from-orange-500/25 via-amber-500/15 to-slate-900' },
  { label: 'Royal Violet', value: 'from-violet-500/25 via-purple-500/15 to-slate-900' },
  { label: 'Cyan Sky', value: 'from-cyan-500/25 via-sky-500/15 to-slate-900' },
];

export const ContentAdminModal: React.FC<{ onNotify: (msg: string) => void }> = ({
  onNotify,
}) => {
  const {
    state,
    syncStatus,
    blobConfigured,
    setIsAdminOpen,
    logoutAdmin,
    updateState,
    saveToStorage,
    resetToDefault,
  } = useCMS();

  const [activeTab, setActiveTab] = useState<AdminTab>('projects');

  const handleAddProject = () => {
    const newItem: ProjectItem = {
      id: `proj-${Date.now()}`,
      title: 'Judul Proyek Baru',
      client: 'Nama Klien / Institusi',
      category: 'Graphic Design',
      year: '2026',
      shortDesc: 'Ringkasan singkat proyek yang tampil di kartu portofolio.',
      fullDesc: 'Deskripsi lengkap peran, proses kreatif, dan hasil proyek.',
      role: 'Graphic Designer',
      tools: ['Adobe Photoshop', 'Illustrator'],
      deliverables: ['Key Visual', 'Social Media Assets'],
      accentGradient: GRADIENT_OPTIONS[0].value,
      badgeText: 'CREATIVE PROJECT',
    };
    updateState((prev) => ({ ...prev, projects: [newItem, ...prev.projects] }));
    onNotify('Proyek baru ditambahkan!');
  };

  const handleAddExperience = (target: 'workExperience' | 'organizations') => {
    const newItem: ExperienceItem = {
      id: `${target}-${Date.now()}`,
      title: target === 'workExperience' ? 'Posisi / Jabatan Baru' : 'Peran Organisasi / Event',
      organization: 'Nama Perusahaan / Organisasi',
      period: '2026 - Sekarang',
      type: target === 'workExperience' ? 'Freelance' : 'Leadership',
      description: 'Deskripsi singkat kontribusi dan pencapaian utama.',
      highlights: ['Highlight 1', 'Highlight 2'],
    };
    updateState((prev) => ({ ...prev, [target]: [newItem, ...prev[target]] }));
    onNotify('Item baru ditambahkan!');
  };

  const handleAddCertification = () => {
    const newItem: CertificationItem = {
      id: `cert-${Date.now()}`,
      title: 'Nama Sertifikasi Baru',
      issuer: 'Lembaga Penerbit',
      period: '2026',
      credentialNote: 'Keterangan kompetensi atau skor sertifikasi.',
    };
    updateState((prev) => ({
      ...prev,
      certifications: [newItem, ...prev.certifications],
    }));
    onNotify('Sertifikasi baru ditambahkan!');
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-950/65 p-3 backdrop-blur-sm sm:p-6">
      <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-4 sm:px-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-extrabold text-[#060D14]">Admin Content Manager</h2>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                  syncStatus === 'synced'
                    ? 'border border-emerald-200 bg-emerald-50 text-emerald-700'
                    : syncStatus === 'saving' || syncStatus === 'loading'
                    ? 'border border-sky-200 bg-sky-50 text-sky-700'
                    : syncStatus === 'error'
                    ? 'border border-rose-200 bg-rose-50 text-rose-700'
                    : 'border border-amber-200 bg-amber-50 text-amber-700'
                }`}
              >
                {syncStatus === 'synced' && <Cloud className="h-3 w-3" />}
                {(syncStatus === 'saving' || syncStatus === 'loading') && (
                  <Loader2 className="h-3 w-3 animate-spin" />
                )}
                {(syncStatus === 'local-only' || syncStatus === 'error') && (
                  <CloudOff className="h-3 w-3" />
                )}
                <span>
                  {syncStatus === 'synced'
                    ? blobConfigured
                      ? 'Cloud Synced'
                      : 'DB Synced (No Blob)'
                    : syncStatus === 'saving'
                    ? 'Menyimpan...'
                    : syncStatus === 'loading'
                    ? 'Memuat...'
                    : syncStatus === 'error'
                    ? 'Gagal Sync'
                    : 'Local Only'}
                </span>
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Tambah atau edit konten. Perubahan otomatis tersimpan & tampil di semua perangkat.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                resetToDefault();
                onNotify('Data dikembalikan ke bawaan awal.');
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>

            <button
              type="button"
              onClick={() => {
                saveToStorage();
                onNotify('Semua perubahan tersimpan!');
              }}
              className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-white"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              <Save className="h-3.5 w-3.5" />
              <span>Simpan</span>
            </button>

            <button
              type="button"
              onClick={logoutAdmin}
              title="Keluar & Kunci Admin"
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-100"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>

            <button
              type="button"
              onClick={() => setIsAdminOpen(false)}
              aria-label="Tutup panel admin"
              className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-slate-200 bg-white px-5 py-3 sm:px-6">
          {(
            [
              { key: 'projects', label: 'Featured Creative Work', icon: Sparkles },
              { key: 'work', label: 'Work Experience', icon: Briefcase },
              { key: 'organizations', label: 'Organization & Events', icon: Users },
              { key: 'certifications', label: 'Certifications', icon: Award },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? 'text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                }`}
                style={active ? { backgroundColor: 'var(--accent)' } : undefined}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="flex-1 space-y-4 overflow-y-auto bg-slate-50/50 p-5 sm:p-6">
          {/* 1. PROJECTS */}
          {activeTab === 'projects' && (
            <>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Daftar Proyek ({state.projects.length})
                </span>
                <button
                  type="button"
                  onClick={handleAddProject}
                  className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-white"
                  style={{ backgroundColor: 'var(--accent)' }}
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Tambah Proyek</span>
                </button>
              </div>

              <div className="space-y-4">
                {state.projects.map((proj) => (
                  <div
                    key={proj.id}
                    className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <input
                        type="text"
                        value={proj.title}
                        onChange={(e) =>
                          updateState((p) => ({
                            ...p,
                            projects: p.projects.map((item) =>
                              item.id === proj.id ? { ...item, title: e.target.value } : item
                            ),
                          }))
                        }
                        placeholder="Judul Proyek"
                        className="flex-1 rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-bold text-slate-900"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          updateState((p) => ({
                            ...p,
                            projects: p.projects.filter((item) => item.id !== proj.id),
                          }))
                        }
                        aria-label="Hapus proyek"
                        className="rounded-lg p-2 text-rose-500 hover:bg-rose-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-4">
                      <input
                        type="text"
                        value={proj.client}
                        onChange={(e) =>
                          updateState((p) => ({
                            ...p,
                            projects: p.projects.map((item) =>
                              item.id === proj.id ? { ...item, client: e.target.value } : item
                            ),
                          }))
                        }
                        placeholder="Klien"
                        className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs"
                      />
                      <select
                        value={proj.category}
                        onChange={(e) =>
                          updateState((p) => ({
                            ...p,
                            projects: p.projects.map((item) =>
                              item.id === proj.id
                                ? {
                                    ...item,
                                    category: e.target.value as ProjectItem['category'],
                                  }
                                : item
                            ),
                          }))
                        }
                        className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs"
                      >
                        <option value="Graphic Design">Graphic Design</option>
                        <option value="Web Dev">Web Dev</option>
                        <option value="Photography">Photography</option>
                        <option value="Social Media">Social Media</option>
                      </select>
                      <input
                        type="text"
                        value={proj.year}
                        onChange={(e) =>
                          updateState((p) => ({
                            ...p,
                            projects: p.projects.map((item) =>
                              item.id === proj.id ? { ...item, year: e.target.value } : item
                            ),
                          }))
                        }
                        placeholder="Tahun"
                        className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs"
                      />
                      <select
                        value={proj.accentGradient}
                        onChange={(e) =>
                          updateState((p) => ({
                            ...p,
                            projects: p.projects.map((item) =>
                              item.id === proj.id
                                ? { ...item, accentGradient: e.target.value }
                                : item
                            ),
                          }))
                        }
                        className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs"
                      >
                        {GRADIENT_OPTIONS.map((g) => (
                          <option key={g.value} value={g.value}>
                            {g.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <textarea
                      rows={2}
                      value={proj.shortDesc}
                      onChange={(e) =>
                        updateState((p) => ({
                          ...p,
                          projects: p.projects.map((item) =>
                            item.id === proj.id ? { ...item, shortDesc: e.target.value } : item
                          ),
                        }))
                      }
                      placeholder="Deskripsi singkat kartu"
                      className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs"
                    />

                    <input
                      type="text"
                      value={proj.tools.join(', ')}
                      onChange={(e) =>
                        updateState((p) => ({
                          ...p,
                          projects: p.projects.map((item) =>
                            item.id === proj.id
                              ? {
                                  ...item,
                                  tools: e.target.value
                                    .split(',')
                                    .map((s) => s.trim())
                                    .filter(Boolean),
                                }
                              : item
                          ),
                        }))
                      }
                      placeholder="Tools (pisahkan dengan koma, misal: Adobe Photoshop, Figma)"
                      className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs"
                    />

                    {/* Banner Image Control */}
                    <div className="flex flex-wrap items-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-2.5">
                      {proj.bannerImage ? (
                        <img
                          src={proj.bannerImage}
                          alt={proj.title}
                          className="h-10 w-16 rounded-lg object-cover"
                        />
                      ) : (
                        <span className="flex h-10 w-16 items-center justify-center rounded-lg bg-slate-200 text-slate-500">
                          <ImageIcon className="h-4 w-4" />
                        </span>
                      )}

                      <input
                        type="text"
                        value={proj.bannerImage ?? ''}
                        onChange={(e) =>
                          updateState((p) => ({
                            ...p,
                            projects: p.projects.map((item) =>
                              item.id === proj.id
                                ? { ...item, bannerImage: e.target.value || undefined }
                                : item
                            ),
                          }))
                        }
                        placeholder="URL gambar banner atau upload file..."
                        className="min-w-[160px] flex-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs"
                      />

                      <label className="cursor-pointer rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100">
                        Upload
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            onNotify('Mengupload banner...');
                            const uploaded = await uploadImageAsset(file);
                            updateState((p) => ({
                              ...p,
                              projects: p.projects.map((item) =>
                                item.id === proj.id
                                  ? { ...item, bannerImage: uploaded.url }
                                  : item
                              ),
                            }));
                            onNotify(
                              uploaded.storage === 'vercel-blob'
                                ? 'Banner proyek terupload ke cloud!'
                                : 'Banner proyek diperbarui!'
                            );
                          }}
                        />
                      </label>

                      {proj.bannerImage && (
                        <button
                          type="button"
                          onClick={() =>
                            updateState((p) => ({
                              ...p,
                              projects: p.projects.map((item) =>
                                item.id === proj.id
                                  ? { ...item, bannerImage: undefined }
                                  : item
                              ),
                            }))
                          }
                          className="rounded-lg px-2 py-1.5 text-xs font-semibold text-rose-500 hover:bg-rose-50"
                        >
                          Hapus
                        </button>
                      )}
                    </div>

                    {/* Project Gallery Photos */}
                    <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50/60 p-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                          Galeri Foto ({proj.gallery?.length ?? 0})
                        </span>
                        <label className="cursor-pointer rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100">
                          + Upload Foto
                          <input
                            type="file"
                            multiple
                            accept="image/*"
                            className="hidden"
                            onChange={async (e) => {
                              const files = Array.from(e.target.files ?? []);
                              if (files.length === 0) return;
                              onNotify(`Mengupload ${files.length} foto...`);
                              const results = await Promise.all(
                                files.map((file) => uploadImageAsset(file))
                              );
                              const valid = results.map((r) => r.url).filter(Boolean);
                              if (valid.length === 0) return;
                              updateState((p) => ({
                                ...p,
                                projects: p.projects.map((item) =>
                                  item.id === proj.id
                                    ? {
                                        ...item,
                                        gallery: [...(item.gallery ?? []), ...valid],
                                      }
                                    : item
                                ),
                              }));
                              const allCloud = results.every((r) => r.storage === 'vercel-blob');
                              onNotify(
                                allCloud
                                  ? `${valid.length} foto terupload ke cloud!`
                                  : `${valid.length} foto galeri ditambahkan!`
                              );
                              e.target.value = '';
                            }}
                          />
                        </label>
                      </div>

                      {proj.gallery && proj.gallery.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {proj.gallery.map((imgUrl, idx) => (
                            <div
                              key={`${proj.id}-gal-${idx}`}
                              className="group relative h-14 w-20 overflow-hidden rounded-lg border border-slate-200 bg-white"
                            >
                              <img
                                src={imgUrl}
                                alt={`Gallery ${idx + 1}`}
                                className="h-full w-full object-cover"
                              />
                              <button
                                type="button"
                                onClick={() =>
                                  updateState((p) => ({
                                    ...p,
                                    projects: p.projects.map((item) =>
                                      item.id === proj.id
                                        ? {
                                            ...item,
                                            gallery: (item.gallery ?? []).filter(
                                              (_, i) => i !== idx
                                            ),
                                          }
                                        : item
                                    ),
                                  }))
                                }
                                aria-label="Hapus foto galeri"
                                className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-black/70 text-[10px] font-bold text-white opacity-0 transition-opacity group-hover:opacity-100"
                              >
                                ×
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* 2 & 3. WORK EXPERIENCE & ORGANIZATIONS */}
          {(activeTab === 'work' || activeTab === 'organizations') && (() => {
            const key = activeTab === 'work' ? 'workExperience' : 'organizations';
            const list = state[key];
            return (
              <>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {activeTab === 'work' ? 'Work Experience' : 'Organization & Events'} ({list.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => handleAddExperience(key)}
                    className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-white"
                    style={{ backgroundColor: 'var(--accent)' }}
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Tambah Item</span>
                  </button>
                </div>

                <div className="space-y-4">
                  {list.map((exp) => (
                    <div
                      key={exp.id}
                      className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <input
                          type="text"
                          value={exp.title}
                          onChange={(e) =>
                            updateState((p) => ({
                              ...p,
                              [key]: p[key].map((item) =>
                                item.id === exp.id ? { ...item, title: e.target.value } : item
                              ),
                            }))
                          }
                          placeholder="Posisi / Peran"
                          className="flex-1 rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-bold text-slate-900"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            updateState((p) => ({
                              ...p,
                              [key]: p[key].filter((item) => item.id !== exp.id),
                            }))
                          }
                          aria-label="Hapus item"
                          className="rounded-lg p-2 text-rose-500 hover:bg-rose-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-3">
                        <input
                          type="text"
                          value={exp.organization}
                          onChange={(e) =>
                            updateState((p) => ({
                              ...p,
                              [key]: p[key].map((item) =>
                                item.id === exp.id
                                  ? { ...item, organization: e.target.value }
                                  : item
                              ),
                            }))
                          }
                          placeholder="Perusahaan / Organisasi"
                          className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs"
                        />
                        <input
                          type="text"
                          value={exp.period}
                          onChange={(e) =>
                            updateState((p) => ({
                              ...p,
                              [key]: p[key].map((item) =>
                                item.id === exp.id ? { ...item, period: e.target.value } : item
                              ),
                            }))
                          }
                          placeholder="Periode (misal: 2025 - Sekarang)"
                          className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs"
                        />
                        <input
                          type="text"
                          value={exp.type}
                          onChange={(e) =>
                            updateState((p) => ({
                              ...p,
                              [key]: p[key].map((item) =>
                                item.id === exp.id ? { ...item, type: e.target.value } : item
                              ),
                            }))
                          }
                          placeholder="Tipe (Freelance / Leadership)"
                          className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs"
                        />
                      </div>

                      <textarea
                        rows={2}
                        value={exp.description}
                        onChange={(e) =>
                          updateState((p) => ({
                            ...p,
                            [key]: p[key].map((item) =>
                              item.id === exp.id
                                ? { ...item, description: e.target.value }
                                : item
                            ),
                          }))
                        }
                        placeholder="Deskripsi"
                        className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs"
                      />

                      <input
                        type="text"
                        value={exp.highlights.join(', ')}
                        onChange={(e) =>
                          updateState((p) => ({
                            ...p,
                            [key]: p[key].map((item) =>
                              item.id === exp.id
                                ? {
                                    ...item,
                                    highlights: e.target.value
                                      .split(',')
                                      .map((s) => s.trim())
                                      .filter(Boolean),
                                  }
                                : item
                            ),
                          }))
                        }
                        placeholder="Highlights (pisahkan dengan koma)"
                        className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs"
                      />
                    </div>
                  ))}
                </div>
              </>
            );
          })()}

          {/* 4. CERTIFICATIONS */}
          {activeTab === 'certifications' && (
            <>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Certifications ({state.certifications.length})
                </span>
                <button
                  type="button"
                  onClick={handleAddCertification}
                  className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-white"
                  style={{ backgroundColor: 'var(--accent)' }}
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Tambah Sertifikasi</span>
                </button>
              </div>

              <div className="space-y-4">
                {state.certifications.map((cert) => (
                  <div
                    key={cert.id}
                    className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <input
                        type="text"
                        value={cert.title}
                        onChange={(e) =>
                          updateState((p) => ({
                            ...p,
                            certifications: p.certifications.map((item) =>
                              item.id === cert.id ? { ...item, title: e.target.value } : item
                            ),
                          }))
                        }
                        placeholder="Nama Sertifikasi"
                        className="flex-1 rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-bold text-slate-900"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          updateState((p) => ({
                            ...p,
                            certifications: p.certifications.filter((item) => item.id !== cert.id),
                          }))
                        }
                        aria-label="Hapus sertifikasi"
                        className="rounded-lg p-2 text-rose-500 hover:bg-rose-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        value={cert.issuer}
                        onChange={(e) =>
                          updateState((p) => ({
                            ...p,
                            certifications: p.certifications.map((item) =>
                              item.id === cert.id ? { ...item, issuer: e.target.value } : item
                            ),
                          }))
                        }
                        placeholder="Penerbit"
                        className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs"
                      />
                      <input
                        type="text"
                        value={cert.period}
                        onChange={(e) =>
                          updateState((p) => ({
                            ...p,
                            certifications: p.certifications.map((item) =>
                              item.id === cert.id ? { ...item, period: e.target.value } : item
                            ),
                          }))
                        }
                        placeholder="Tahun / Masa Berlaku"
                        className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs"
                      />
                    </div>

                    <input
                      type="text"
                      value={cert.credentialNote}
                      onChange={(e) =>
                        updateState((p) => ({
                          ...p,
                          certifications: p.certifications.map((item) =>
                            item.id === cert.id
                              ? { ...item, credentialNote: e.target.value }
                              : item
                          ),
                        }))
                      }
                      placeholder="Catatan / Skor Sertifikasi"
                      className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs"
                    />
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
