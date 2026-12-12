import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    CheckCircle2,
    Loader2,
    Lock,
    Sparkles,
    Trash2,
    UploadCloud,
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { CATEGORIES } from '../data/products';
import { useProducts } from '../hooks/useProducts';

const VALID_CATEGORIES = CATEGORIES.filter((c) => c !== 'All');

// Compress image to max 800px base64 for fast Gemini Vision analysis
function fileToCompressedBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = reject;
        reader.onload = (e) => {
            const img = new Image();
            img.onerror = reject;
            img.onload = () => {
                const maxDim = 800;
                let { width, height } = img;
                if (width > maxDim || height > maxDim) {
                    const ratio = Math.min(maxDim / width, maxDim / height);
                    width = Math.round(width * ratio);
                    height = Math.round(height * ratio);
                }
                const canvas = document.createElement('canvas');
                canvas.width = width;
                canvas.height = height;
                canvas.getContext('2d').drawImage(img, 0, 0, width, height);
                const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
                resolve(dataUrl.split(',')[1]);
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    });
}

export default function Admin() {
    const [unlocked, setUnlocked] = useState(false);
    const [passwordInput, setPasswordInput] = useState('');
    const [authError, setAuthError] = useState('');

    const [drafts, setDrafts] = useState([]);
    const [analyzing, setAnalyzing] = useState(false);
    const [publishing, setPublishing] = useState(false);
    const [statusMsg, setStatusMsg] = useState('');

    const { products: liveProducts, refetch } = useProducts();

    const handleLogin = (e) => {
        e.preventDefault();
        const expected = import.meta.env.VITE_ADMIN_PASSWORD || 'trendy2026';
        if (passwordInput === expected) {
            setUnlocked(true);
            setAuthError('');
        } else {
            setAuthError('Incorrect password');
        }
    };

    const handleFilesSelected = (e) => {
        const files = Array.from(e.target.files || []);
        if (!files.length) return;

        const newDrafts = files.map((file) => ({
            localId: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
            file,
            previewUrl: URL.createObjectURL(file),
            name: file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' '),
            category: VALID_CATEGORIES[0],
            badge: 'New Drop',
            finish: 'Glossy Protective Shell',
            description: '',
            status: 'pending', // pending | analyzing | ready | published | error
        }));

        setDrafts((prev) => [...newDrafts, ...prev]);
        setStatusMsg('');
        e.target.value = '';
    };

    const updateDraft = (localId, field, value) => {
        setDrafts((prev) =>
            prev.map((d) => (d.localId === localId ? { ...d, [field]: value } : d))
        );
    };

    const removeDraft = (localId) => {
        setDrafts((prev) => {
            const target = prev.find((d) => d.localId === localId);
            if (target?.previewUrl) URL.revokeObjectURL(target.previewUrl);
            return prev.filter((d) => d.localId !== localId);
        });
    };

    const analyzeAllWithAI = async () => {
        if (!drafts.length) return;
        setAnalyzing(true);
        setStatusMsg('AI is scanning your phone covers...');

        let failCount = 0;
        let lastError = '';
        for (const draft of drafts) {
            if (draft.status === 'ready' || draft.status === 'published') continue;
            updateDraft(draft.localId, 'status', 'analyzing');

            try {
                const imageBase64 = await fileToCompressedBase64(draft.file);
                const res = await fetch('/api/analyze-cover', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ imageBase64, mimeType: 'image/jpeg' }),
                });

                const rawBody = await res.text();
                let data = {};
                try {
                    data = rawBody ? JSON.parse(rawBody) : {};
                } catch {
                    throw new Error(
                        `Invalid server response (HTTP ${res.status}): ${rawBody.slice(0, 120) || 'Empty body'}`
                    );
                }
                if (!res.ok) {
                    throw new Error(data.error || `AI error (HTTP ${res.status})`);
                }

                setDrafts((prev) =>
                    prev.map((d) =>
                        d.localId === draft.localId
                            ? {
                                ...d,
                                name: data.name || d.name,
                                category: VALID_CATEGORIES.includes(data.category)
                                    ? data.category
                                    : VALID_CATEGORIES[0],
                                badge: data.badge || 'New Drop',
                                finish: data.finish || d.finish,
                                description: data.description || '',
                                status: 'ready',
                            }
                            : d
                    )
                );
            } catch (err) {
                console.error(err);
                failCount += 1;
                lastError = err.message || 'Unknown error';
                updateDraft(draft.localId, 'status', 'error');
            }
        }

        setAnalyzing(false);
        setStatusMsg(
            failCount > 0
                ? `AI scan finished with ${failCount} error(s): ${lastError}`
                : 'AI scan complete! Review details and click Publish All Live.'
        );
    };

    const publishAllLive = async () => {
        if (!supabase) {
            setStatusMsg('Supabase is not configured. Check your .env variables.');
            return;
        }

        const toPublish = drafts.filter((d) => d.status !== 'published');
        if (!toPublish.length) return;

        setPublishing(true);
        setStatusMsg('Uploading images & publishing to Trendy.lk...');

        let failCount = 0;
        let lastError = '';
        for (const draft of toPublish) {
            try {
                const ext = draft.file.name.split('.').pop() || 'jpg';
                const filePath = `cover-${Date.now()}-${Math.random()
                    .toString(36)
                    .slice(2)}.${ext}`;

                const { error: uploadError } = await supabase.storage
                    .from('covers')
                    .upload(filePath, draft.file, { cacheControl: '3600', upsert: false });

                if (uploadError) throw uploadError;

                const { data: urlData } = supabase.storage
                    .from('covers')
                    .getPublicUrl(filePath);

                const { error: dbError } = await supabase.from('products').insert([
                    {
                        name: draft.name,
                        category: draft.category,
                        badge: draft.badge,
                        finish: draft.finish,
                        description: draft.description,
                        image: urlData.publicUrl,
                    },
                ]);

                if (dbError) throw dbError;
                updateDraft(draft.localId, 'status', 'published');
            } catch (err) {
                console.error(err);
                failCount += 1;
                lastError = err.message || 'Unknown error';
                updateDraft(draft.localId, 'status', 'error');
            }
        }

        setPublishing(false);
        setStatusMsg(
            failCount > 0
                ? `Publishing completed with ${failCount} error(s): ${lastError}`
                : 'Published live! Your new covers are now visible on the store.'
        );
        refetch();
    };

    const deleteLiveProduct = async (id) => {
        if (!supabase) return;
        const { error } = await supabase.from('products').delete().eq('id', id);
        if (error) {
            console.error(error);
            setStatusMsg(`Failed to delete cover: ${error.message}`);
            return;
        }
        refetch();
    };

    if (!unlocked) {
        return (
            <div className="mx-auto flex min-h-[70vh] max-w-md items-center px-4">
                <form
                    onSubmit={handleLogin}
                    className="w-full rounded-3xl border border-black/5 bg-white p-8 shadow-card"
                >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-trendy-orange/15 text-trendy-orange">
                        <Lock className="h-5 w-5" />
                    </div>
                    <h1 className="mt-4 font-display text-2xl font-bold text-trendy-ink">
                        Trendy.lk Studio Admin
                    </h1>
                    <p className="mt-1 text-xs text-neutral-500">
                        Enter your admin password to bulk upload &amp; AI-tag phone covers.
                    </p>
                    <input
                        type="password"
                        value={passwordInput}
                        onChange={(e) => setPasswordInput(e.target.value)}
                        placeholder="Admin password"
                        className="mt-5 w-full rounded-xl border border-neutral-200 bg-trendy-blush/50 px-4 py-3 text-sm outline-none focus:border-trendy-orange focus:bg-white"
                    />
                    {authError && (
                        <p className="mt-2 text-xs font-semibold text-red-500">{authError}</p>
                    )}
                    <button
                        type="submit"
                        className="mt-4 w-full rounded-2xl bg-trendy-ink py-3 text-sm font-bold text-white transition hover:bg-trendy-orange"
                    >
                        Unlock Studio
                    </button>
                </form>
            </div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
        >
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-trendy-orange">
                        AI Bulk Uploader
                    </span>
                    <h1 className="mt-1 font-display text-3xl font-bold text-trendy-ink">
                        Add New Phone Covers
                    </h1>
                </div>

                <div className="flex flex-wrap gap-3">
                    <button
                        onClick={analyzeAllWithAI}
                        disabled={analyzing || drafts.length === 0}
                        className="inline-flex items-center gap-2 rounded-full bg-trendy-orange px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-trendy-orangeDark disabled:opacity-50"
                    >
                        {analyzing ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                            <Sparkles className="h-4 w-4" />
                        )}
                        Analyze All with AI
                    </button>

                    <button
                        onClick={publishAllLive}
                        disabled={publishing || drafts.length === 0}
                        className="inline-flex items-center gap-2 rounded-full bg-trendy-ink px-5 py-2.5 text-xs font-bold text-white transition hover:bg-neutral-800 disabled:opacity-50"
                    >
                        {publishing ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                            <CheckCircle2 className="h-4 w-4 text-[#25D366]" />
                        )}
                        Publish All Live
                    </button>
                </div>
            </div>

            {statusMsg && (
                <div className="mt-4 rounded-2xl bg-trendy-orange/10 px-4 py-3 text-xs font-semibold text-trendy-orangeDark">
                    {statusMsg}
                </div>
            )}

            {/* Bulk Dropzone */}
            <label className="mt-6 flex cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed border-trendy-orange/40 bg-white p-10 text-center transition hover:border-trendy-orange hover:bg-trendy-blush/50">
                <UploadCloud className="h-10 w-10 text-trendy-orange" />
                <p className="mt-3 text-sm font-bold text-trendy-ink">
                    Click to select multiple back cover photos (Bulk Upload)
                </p>
                <p className="mt-1 text-xs text-neutral-500">
                    JPG, PNG, or WEBP — upload 5, 10, or 20 covers at once
                </p>
                <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleFilesSelected}
                    className="hidden"
                />
            </label>

            {/* Draft Cards */}
            {drafts.length > 0 && (
                <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {drafts.map((draft) => (
                        <div
                            key={draft.localId}
                            className="overflow-hidden rounded-3xl border border-black/5 bg-white p-4 shadow-sm"
                        >
                            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-trendy-peach">
                                <img
                                    src={draft.previewUrl}
                                    alt={draft.name}
                                    className="h-full w-full object-cover"
                                />
                                <span className="absolute left-3 top-3 rounded-full bg-trendy-ink/85 px-2.5 py-1 text-[10px] font-bold uppercase text-white">
                                    {draft.status}
                                </span>
                                <button
                                    onClick={() => removeDraft(draft.localId)}
                                    className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-neutral-600 hover:text-red-500"
                                >
                                    <Trash2 className="h-4 w-4" />
                                </button>
                            </div>

                            <div className="mt-4 space-y-2.5">
                                <input
                                    type="text"
                                    value={draft.name}
                                    onChange={(e) => updateDraft(draft.localId, 'name', e.target.value)}
                                    placeholder="Cover Title"
                                    className="w-full rounded-xl border border-neutral-200 px-3 py-2 text-sm font-bold outline-none focus:border-trendy-orange"
                                />

                                <div className="grid grid-cols-2 gap-2">
                                    <select
                                        value={draft.category}
                                        onChange={(e) =>
                                            updateDraft(draft.localId, 'category', e.target.value)
                                        }
                                        className="rounded-xl border border-neutral-200 px-2.5 py-2 text-xs font-semibold outline-none focus:border-trendy-orange"
                                    >
                                        {VALID_CATEGORIES.map((c) => (
                                            <option key={c} value={c}>
                                                {c}
                                            </option>
                                        ))}
                                    </select>

                                    <input
                                        type="text"
                                        value={draft.badge}
                                        onChange={(e) =>
                                            updateDraft(draft.localId, 'badge', e.target.value)
                                        }
                                        placeholder="Badge"
                                        className="rounded-xl border border-neutral-200 px-2.5 py-2 text-xs outline-none focus:border-trendy-orange"
                                    />
                                </div>

                                <input
                                    type="text"
                                    value={draft.finish}
                                    onChange={(e) =>
                                        updateDraft(draft.localId, 'finish', e.target.value)
                                    }
                                    placeholder="Finish (e.g., Glossy + Raised Lens Guard)"
                                    className="w-full rounded-xl border border-neutral-200 px-3 py-2 text-xs outline-none focus:border-trendy-orange"
                                />

                                <textarea
                                    rows="3"
                                    value={draft.description}
                                    onChange={(e) =>
                                        updateDraft(draft.localId, 'description', e.target.value)
                                    }
                                    placeholder="AI generated description will appear here..."
                                    className="w-full rounded-xl border border-neutral-200 px-3 py-2 text-xs outline-none focus:border-trendy-orange"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Live Storefront Covers Manager */}
            <div className="mt-14 border-t border-black/10 pt-10">
                <h2 className="font-display text-2xl font-bold text-trendy-ink">
                    Live Covers ({liveProducts.length})
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {liveProducts.map((item) => (
                        <div
                            key={item.id}
                            className="flex items-center gap-3 rounded-2xl border border-black/5 bg-white p-3 shadow-sm"
                        >
                            <img
                                src={item.image}
                                alt={item.name}
                                className="h-14 w-14 rounded-xl object-cover"
                            />
                            <div className="min-w-0 flex-1">
                                <p className="truncate text-xs font-bold text-trendy-ink">
                                    {item.name}
                                </p>
                                <p className="text-[10px] font-semibold text-trendy-orange">
                                    {item.category}
                                </p>
                            </div>
                            {supabase && (
                                <button
                                    onClick={() => deleteLiveProduct(item.id)}
                                    className="text-neutral-400 hover:text-red-500"
                                    title="Delete from live store"
                                >
                                    <Trash2 className="h-4 w-4" />
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}