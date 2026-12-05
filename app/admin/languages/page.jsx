'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { useEmployeeAuth } from '@/context/EmployeeAuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { isLanguageControllerUser } from '@/lib/i18n/permissions';
import { TRANSLATION_ENTRIES, I18N_FILE_GROUPS } from '@/lib/i18n/translations';
import {
  Languages,
  Globe,
  FileCode2,
  FolderOpen,
  Search,
  Save,
  RotateCcw,
  CheckCircle2,
  ShieldAlert,
  Lock,
  ArrowLeft,
  Info,
  Loader2,
} from 'lucide-react';

export default function AdminLanguagesPage() {
  const { currentUser } = useEmployeeAuth();
  const {
    settings,
    overrides,
    updateAdminSettings,
    saveTranslationEntry,
    resetTranslationEntry,
  } = useLanguage();

  const canControl = isLanguageControllerUser(currentUser);

  const [selectedFile, setSelectedFile] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [draftValues, setDraftValues] = useState({});
  const [savingKey, setSavingKey] = useState('');
  const [settingsSaving, setSettingsSaving] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  };

  const allEntryKeys = useMemo(() => Object.keys(TRANSLATION_ENTRIES), []);

  const fileCounts = useMemo(() => {
    const counts = { ALL: allEntryKeys.length };
    for (const f of I18N_FILE_GROUPS) {
      counts[f] = allEntryKeys.filter((k) => TRANSLATION_ENTRIES[k].filePath === f).length;
    }
    return counts;
  }, [allEntryKeys]);

  const filteredEntries = useMemo(() => {
    const q = searchTerm.toLowerCase().trim();
    return allEntryKeys
      .map((key) => {
        const base = TRANSLATION_ENTRIES[key];
        const ov = overrides[key] || {};
        const draft = draftValues[key] || {};
        return {
          key,
          filePath: base.filePath,
          section: base.section,
          lineHint: base.lineHint,
          en: draft.en ?? ov.en ?? base.en,
          hi: draft.hi ?? ov.hi ?? base.hi,
          mr: draft.mr ?? ov.mr ?? base.mr,
          isCustomized: Boolean(overrides[key]),
          updatedBy: ov.updatedBy || '',
        };
      })
      .filter((item) => {
        if (selectedFile !== 'ALL' && item.filePath !== selectedFile) return false;
        if (!q) return true;
        return (
          item.filePath.toLowerCase().includes(q) ||
          item.section.toLowerCase().includes(q) ||
          item.lineHint.toLowerCase().includes(q) ||
          item.key.toLowerCase().includes(q) ||
          item.en.toLowerCase().includes(q) ||
          item.hi.toLowerCase().includes(q) ||
          item.mr.toLowerCase().includes(q)
        );
      });
  }, [allEntryKeys, selectedFile, searchTerm, overrides, draftValues]);

  const handleDraftChange = (key, langField, value) => {
    const base = TRANSLATION_ENTRIES[key];
    const ov = overrides[key] || {};
    setDraftValues((prev) => ({
      ...prev,
      [key]: {
        en: prev[key]?.en ?? ov.en ?? base.en,
        hi: prev[key]?.hi ?? ov.hi ?? base.hi,
        mr: prev[key]?.mr ?? ov.mr ?? base.mr,
        [langField]: value,
      },
    }));
  };

  const handleSaveSettings = async (partial) => {
    try {
      setSettingsSaving(true);
      await updateAdminSettings(partial);
      showToast('Master language switch updated in Neon PostgreSQL.');
    } catch (err) {
      showToast(err.message || 'Failed to update switch', 'error');
    } finally {
      setSettingsSaving(false);
    }
  };

  const handleSaveLine = async (item) => {
    try {
      setSavingKey(item.key);
      await saveTranslationEntry(item.key, {
        en: item.en,
        hi: item.hi,
        mr: item.mr,
      });
      setDraftValues((prev) => {
        const next = { ...prev };
        delete next[item.key];
        return next;
      });
      showToast(`Saved "${item.key}" (${item.filePath}) to Neon DB.`);
    } catch (err) {
      showToast(err.message || 'Save failed', 'error');
    } finally {
      setSavingKey('');
    }
  };

  const handleResetLine = async (key) => {
    try {
      setSavingKey(key);
      await resetTranslationEntry(key);
      setDraftValues((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
      showToast(`Restored default text for "${key}".`);
    } catch (err) {
      showToast(err.message || 'Reset failed', 'error');
    } finally {
      setSavingKey('');
    }
  };

  if (!canControl) {
    return (
      <div className="max-w-xl mx-auto mt-12 p-8 rounded-3xl bg-white border border-rose-200 shadow-lg text-center space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center mx-auto">
          <Lock className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-extrabold text-[#0A224E]">
          Restricted Access: Language Control
        </h1>
        <p className="text-sm text-[#475569] leading-relaxed">
          Website multi-language switching and line editing (English / Hindi / Marathi) are controlled exclusively by{' '}
          <strong className="text-[#0A224E]">Dhiraj Gaikwad</strong>,{' '}
          <strong className="text-[#0A224E]">Vivek Pawar</strong>, and{' '}
          <strong className="text-[#0A224E]">Kaustubh Ronge</strong>.
        </p>
        <Link
          href="/admin"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0A224E] text-white text-xs font-bold hover:bg-[#0062E6] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Executive Overview</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-50 px-4 py-3 rounded-2xl shadow-xl border text-xs font-bold flex items-center gap-2 ${
            toast.type === 'error'
              ? 'bg-rose-600 text-white border-rose-700'
              : 'bg-emerald-600 text-white border-emerald-700'
          }`}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toast.message}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0062E6] mb-1">
            <Languages className="w-4 h-4 text-[#FF8800]" />
            <span>Authorized Controller: {currentUser?.name}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A224E]">
            Multi-Language Website Switch &amp; File Path Editor
          </h1>
          <p className="text-sm text-[#475569] mt-1">
            Control English, Hindi (हिंदी), and Marathi (मराठी) across the website and edit any line mapped to its exact source file path.
          </p>
        </div>

        <Link
          href="/admin"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#E2E8F0] text-xs font-bold text-[#0A224E] hover:bg-slate-50 self-start md:self-auto"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Overview</span>
        </Link>
      </div>

      {/* Master Language Switch Box */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-blue-200 shadow-xs space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <h2 className="text-lg font-extrabold text-[#0A224E] flex items-center gap-2">
              <Globe className="w-5 h-5 text-[#0062E6]" />
              <span>Master Website Language Switch</span>
            </h2>
            <p className="text-xs text-[#475569] mt-1">
              Exclusively managed by Dhiraj, Vivek, and Kaustubh. Changes save straight to Neon DB for all website visitors.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Enable/Disable Multi-Language Switch */}
            <button
              type="button"
              disabled={settingsSaving}
              onClick={() => handleSaveSettings({ multiLangEnabled: !settings.multiLangEnabled })}
              className={`px-4 py-2.5 rounded-xl text-xs font-extrabold border transition-all cursor-pointer flex items-center gap-2 ${
                settings.multiLangEnabled
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-700'
                  : 'bg-slate-200 hover:bg-slate-300 text-slate-700 border-slate-300'
              }`}
            >
              {settingsSaving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Globe className="w-3.5 h-3.5" />}
              <span>{settings.multiLangEnabled ? 'Multi-Language: ON' : 'Multi-Language: OFF'}</span>
            </button>

            {/* Show/Hide Visitor Switcher in Navbar */}
            <button
              type="button"
              disabled={settingsSaving}
              onClick={() => handleSaveSettings({ showPublicSwitcher: !settings.showPublicSwitcher })}
              className={`px-4 py-2.5 rounded-xl text-xs font-extrabold border transition-all cursor-pointer ${
                settings.showPublicSwitcher
                  ? 'bg-[#EFF6FF] text-[#0062E6] border-blue-200 hover:bg-blue-100'
                  : 'bg-[#F8FAFC] text-slate-500 border-slate-200 hover:bg-slate-100'
              }`}
            >
              Navbar Switcher: {settings.showPublicSwitcher ? 'Visible' : 'Hidden'}
            </button>
          </div>
        </div>

        {/* Default Active Site Language Selector */}
        <div className="pt-4 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-xs font-bold text-[#0A224E]">
            Default Website Language (when visitors arrive):
          </div>
          <div className="inline-flex items-center bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-1 text-xs font-bold">
            {[
              { code: 'en', label: 'English (EN)' },
              { code: 'hi', label: 'Hindi (हिंदी)' },
              { code: 'mr', label: 'Marathi (मराठी)' },
            ].map((opt) => (
              <button
                key={opt.code}
                type="button"
                disabled={settingsSaving || !settings.multiLangEnabled}
                onClick={() => handleSaveSettings({ defaultLanguage: opt.code })}
                className={`px-4 py-2 rounded-lg transition-all cursor-pointer disabled:opacity-50 ${
                  settings.defaultLanguage === opt.code
                    ? 'bg-[#0062E6] text-white shadow-xs'
                    : 'text-[#475569] hover:text-[#0A224E]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Rule Notice */}
        <div className="p-3.5 rounded-xl bg-[#FFF7ED] border border-orange-200 text-xs text-[#0A224E] flex items-start gap-2.5">
          <Info className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" />
          <span>
            <strong>Policy Locked:</strong> Team member names, roles, specialties, skills, and biographies in{' '}
            <code className="font-mono text-[#EA580C]">lib/teamData.js</code> and{' '}
            <code className="font-mono text-[#EA580C]">app/about/page.jsx</code> are always displayed in <strong>English</strong> regardless of selected language.
          </span>
        </div>
      </div>

      {/* File & Path Explorer + Line Editor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Sidebar: Exact File Paths List */}
        <div className="lg:col-span-4 bg-white rounded-3xl border border-[#E2E8F0] p-5 shadow-2xs space-y-3 lg:sticky lg:top-24">
          <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
            <h3 className="text-sm font-extrabold text-[#0A224E] flex items-center gap-2">
              <FolderOpen className="w-4 h-4 text-[#FF8800]" />
              <span>Source Files &amp; Paths</span>
            </h3>
            <span className="text-[11px] font-mono font-bold text-[#0062E6] bg-[#EFF6FF] px-2 py-0.5 rounded-full border border-blue-200">
              {I18N_FILE_GROUPS.length} Files
            </span>
          </div>

          <div className="space-y-1.5 max-h-[65vh] overflow-y-auto pr-1">
            <button
              type="button"
              onClick={() => setSelectedFile('ALL')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedFile === 'ALL'
                  ? 'bg-[#0062E6] text-white shadow-xs'
                  : 'bg-[#F8FAFC] text-[#0A224E] hover:bg-slate-100'
              }`}
            >
              <span>All Mapped Website Files</span>
              <span className="font-mono text-[11px] opacity-90">{fileCounts.ALL}</span>
            </button>

            {I18N_FILE_GROUPS.map((filePath) => (
              <button
                key={filePath}
                type="button"
                onClick={() => setSelectedFile(filePath)}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-left text-xs transition-all cursor-pointer ${
                  selectedFile === filePath
                    ? 'bg-[#FFF7ED] text-[#EA580C] border border-orange-200 font-extrabold'
                    : 'text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0A224E] font-medium'
                }`}
              >
                <span className="flex items-center gap-2 min-w-0">
                  <FileCode2 className="w-3.5 h-3.5 shrink-0 text-[#0062E6]" />
                  <span className="font-mono text-[11px] truncate">{filePath}</span>
                </span>
                <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-white border border-slate-200 text-slate-600 shrink-0">
                  {fileCounts[filePath]}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Right Panel: Search + Trilingual Line Editor */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] p-4 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="relative w-full">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by file path, section, English, Hindi, or Marathi text..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#0A224E] focus:outline-none focus:ring-2 focus:ring-[#0062E6]"
              />
            </div>
            <div className="text-xs font-mono font-bold text-slate-500 shrink-0">
              Showing {filteredEntries.length} lines
            </div>
          </div>

          {filteredEntries.length === 0 ? (
            <div className="p-10 rounded-3xl bg-white border border-[#E2E8F0] text-center text-sm text-slate-500">
              No translation lines match your search criteria.
            </div>
          ) : (
            <div className="space-y-4">
              {filteredEntries.map((item) => {
                const isBusy = savingKey === item.key;
                const hasDraft = Boolean(draftValues[item.key]);
                return (
                  <div
                    key={item.key}
                    className="p-5 sm:p-6 rounded-3xl bg-white border border-[#E2E8F0] shadow-2xs space-y-4 hover:border-blue-200 transition-colors"
                  >
                    {/* Path & Meta Header */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#EFF6FF] border border-blue-200 text-[11px] font-mono font-bold text-[#0062E6]">
                          <FileCode2 className="w-3.5 h-3.5" />
                          <span>{item.filePath}</span>
                        </span>
                        <span className="text-xs font-bold text-[#0A224E]">
                          {item.section}
                        </span>
                        <span className="text-[11px] text-slate-400">• {item.lineHint}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-slate-400 bg-slate-50 px-2 py-0.5 rounded border border-slate-200">
                          {item.key}
                        </span>
                        {item.isCustomized && (
                          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                            Custom DB Saved
                          </span>
                        )}
                      </div>
                    </div>

                    {/* 3 Language Inputs */}
                    <div className="space-y-3">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                          English (EN)
                        </label>
                        <textarea
                          rows={2}
                          value={item.en}
                          onChange={(e) => handleDraftChange(item.key, 'en', e.target.value)}
                          className="w-full px-3.5 py-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#0A224E] focus:outline-none focus:ring-2 focus:ring-[#0062E6] focus:bg-white"
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0062E6] mb-1">
                            Hindi (हिंदी)
                          </label>
                          <textarea
                            rows={2}
                            value={item.hi}
                            onChange={(e) => handleDraftChange(item.key, 'hi', e.target.value)}
                            className="w-full px-3.5 py-2 rounded-xl bg-[#F8FAFC] border border-blue-200 text-xs text-[#0A224E] focus:outline-none focus:ring-2 focus:ring-[#0062E6] focus:bg-white"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold uppercase tracking-wider text-[#EA580C] mb-1">
                            Marathi (मराठी)
                          </label>
                          <textarea
                            rows={2}
                            value={item.mr}
                            onChange={(e) => handleDraftChange(item.key, 'mr', e.target.value)}
                            className="w-full px-3.5 py-2 rounded-xl bg-[#F8FAFC] border border-orange-200 text-xs text-[#0A224E] focus:outline-none focus:ring-2 focus:ring-[#FF8800] focus:bg-white"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Row Actions */}
                    <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
                      <div className="text-[11px] text-slate-400">
                        {item.updatedBy ? `Last updated by: ${item.updatedBy}` : 'Using built-in default'}
                      </div>

                      <div className="flex items-center gap-2">
                        {item.isCustomized && (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => handleResetLine(item.key)}
                            className="px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-bold flex items-center gap-1 cursor-pointer"
                          >
                            <RotateCcw className="w-3 h-3" />
                            <span>Reset Default</span>
                          </button>
                        )}
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => handleSaveLine(item)}
                          className={`px-4 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 cursor-pointer transition-all ${
                            hasDraft
                              ? 'bg-[#EA580C] hover:bg-orange-700 text-white shadow-sm'
                              : 'bg-[#0062E6] hover:bg-[#0A224E] text-white'
                          }`}
                        >
                          {isBusy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                          <span>Save Line</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
