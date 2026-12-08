'use client';

import { useMemo, useState } from 'react';
import {
  BookOpen,
  Heart,
  LogIn,
  MessageSquare,
  Send,
  Shield,
  Sparkles,
} from 'lucide-react';
import { useAuth0Vz } from '@/components/Auth0ProviderClient';
import { PageHeaderStrip } from '@/components/PageHeaderStrip';
import { useVzWorkspace } from '@/components/VzWorkspaceProvider';
import { formatRelativeTime } from '@/lib/i18n';
import type { CulturalForumTopic } from '@/lib/types';

const FORUM_TOPICS: Array<{
  id: CulturalForumTopic | 'all';
  labelId: string;
  labelEn: string;
}> = [
  { id: 'all', labelId: 'Semua Diskusi', labelEn: 'All Discussions' },
  {
    id: 'history_archipelago',
    labelId: 'Sejarah & Arkeologi',
    labelEn: 'History & Archaeology',
  },
  {
    id: 'living_traditions',
    labelId: 'Tradisi Hidup & Adat',
    labelEn: 'Living Traditions & Customs',
  },
  {
    id: 'literature_book_review',
    labelId: 'Sastra & Bedah Buku',
    labelEn: 'Literature & Book Reviews',
  },
  {
    id: 'language_script',
    labelId: 'Bahasa & Aksara Daerah',
    labelEn: 'Languages & Regional Scripts',
  },
  {
    id: 'global_exchange',
    labelId: 'Pertukaran Budaya Dunia',
    labelEn: 'Global Cultural Exchange',
  },
];

export function CommunityPageClient() {
  const { user: authUser } = useAuth0Vz();
  const {
    lang,
    culturePosts,
    openAccountModal,
    createCulturePost,
    toggleCultureAppreciation,
    addCultureReply,
  } = useVzWorkspace();

  const [selectedTopic, setSelectedTopic] = useState<CulturalForumTopic | 'all'>('all');
  const [draftTopic, setDraftTopic] = useState<CulturalForumTopic>('history_archipelago');
  const [draftRegion, setDraftRegion] = useState('');
  const [draftReference, setDraftReference] = useState('');
  const [draftBody, setDraftBody] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);

  const [replyingPostId, setReplyingPostId] = useState<string | null>(null);
  const [replyDraft, setReplyDraft] = useState('');

  const filteredPosts = useMemo(() => {
    if (selectedTopic === 'all') return culturePosts;
    return culturePosts.filter((p) => p.topic === selectedTopic);
  }, [culturePosts, selectedTopic]);

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authUser) {
      openAccountModal();
      return;
    }
    const cleanedBody = draftBody.trim();
    if (!cleanedBody) return;

    createCulturePost({
      authorName: isAnonymous
        ? lang === 'id'
          ? 'Kontributor Budaya Anonim'
          : 'Anonymous Cultural Contributor'
        : authUser.name,
      authorHandle: isAnonymous ? '@anonim.culture' : `@${authUser.name.toLowerCase().replace(/[^a-z0-9]/g, '')}`,
      isAnonymous,
      topic: draftTopic,
      regionLabel: draftRegion.trim() || undefined,
      referenceWork: draftReference.trim() || undefined,
      body: cleanedBody,
    });

    setDraftBody('');
    setDraftRegion('');
    setDraftReference('');
  };

  const handleSendReply = (postId: string) => {
    if (!authUser) {
      openAccountModal();
      return;
    }
    const cleaned = replyDraft.trim();
    if (!cleaned) return;
    addCultureReply(postId, authUser.name, cleaned, false);
    setReplyDraft('');
    setReplyingPostId(null);
  };

  const getTopicLabel = (topic: CulturalForumTopic) => {
    const found = FORUM_TOPICS.find((t) => t.id === topic);
    return found ? (lang === 'id' ? found.labelId : found.labelEn) : topic;
  };

  return (
    <div className="space-y-8">
      <PageHeaderStrip
        portal="culture"
        routePath="/community"
        breadcrumbLabel={lang === 'id' ? 'Forum Budaya Terbuka' : 'Open Cultural Forum'}
        title={
          lang === 'id'
            ? 'Forum Diskusi Budaya, Bedah Buku & Pertukaran Tradisi'
            : 'Open Cultural Forum, Book Reviews & Tradition Exchange'
        }
        description={
          lang === 'id'
            ? 'Ruang kronologis terbuka untuk berbagi catatan lapangan, ulasan buku sejarah & sastra, serta diskusi pelestarian tradisi daerah. Masuk akun Auth0 vz.gay untuk mengirim diskusi, memberi apresiasi, dan membalas.'
            : 'Open chronological space for sharing field observations, history & literary book reviews, and living tradition discussions. Sign in with your vz.gay Auth0 account to post, appreciate, and reply.'
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Composer Card (5 cols) */}
        <section
          aria-labelledby="culture-composer-heading"
          className="lg:col-span-5 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 space-y-4"
        >
          <div className="space-y-1">
            <h2
              id="culture-composer-heading"
              className="font-display text-lg font-bold text-stone-900 dark:text-white flex items-center gap-2"
            >
              <MessageSquare className="w-5 h-5 text-amber-700 dark:text-amber-400" />
              <span>
                {lang === 'id'
                  ? 'Tulis Catatan Diskusi atau Bedah Buku'
                  : 'Write a Cultural Discussion or Book Review'}
              </span>
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              {lang === 'id'
                ? 'Berbagi perspektif sejarah, tradisi lisan, atau resensi literatur dengan komunitas VZ Culture.'
                : 'Share historical perspectives, oral traditions, or book reviews with the VZ Culture community.'}
            </p>
          </div>

          <form onSubmit={handleCreatePost} className="space-y-3.5 text-xs">
            <div>
              <label
                htmlFor="forum-topic-select"
                className="block font-semibold text-stone-700 dark:text-stone-300 mb-1"
              >
                {lang === 'id' ? 'Topik Bahasan' : 'Discussion Topic'}
              </label>
              <select
                id="forum-topic-select"
                value={draftTopic}
                onChange={(e) => setDraftTopic(e.target.value as CulturalForumTopic)}
                className="w-full px-3 py-2 text-xs sm:text-sm rounded-lg border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100"
              >
                {FORUM_TOPICS.filter((t) => t.id !== 'all').map((t) => (
                  <option key={t.id} value={t.id}>
                    {lang === 'id' ? t.labelId : t.labelEn}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="forum-region-input"
                  className="block font-semibold text-stone-700 dark:text-stone-300 mb-1"
                >
                  {lang === 'id' ? 'Kawasan / Daerah (Opsional)' : 'Region / Locale (Optional)'}
                </label>
                <input
                  id="forum-region-input"
                  type="text"
                  value={draftRegion}
                  onChange={(e) => setDraftRegion(e.target.value)}
                  placeholder={lang === 'id' ? 'Misal: Jawa Tengah / Maluku' : 'e.g. Central Java / Kyoto'}
                  className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100"
                />
              </div>

              <div>
                <label
                  htmlFor="forum-ref-input"
                  className="block font-semibold text-stone-700 dark:text-stone-300 mb-1"
                >
                  {lang === 'id' ? 'Rujukan Buku / Naskah' : 'Reference Book / Manuscript'}
                </label>
                <input
                  id="forum-ref-input"
                  type="text"
                  value={draftReference}
                  onChange={(e) => setDraftReference(e.target.value)}
                  placeholder={lang === 'id' ? 'Misal: Nusa Jawa: Silang Budaya' : 'e.g. Le Carrefour Javanais'}
                  className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="forum-body-input"
                className="block font-semibold text-stone-700 dark:text-stone-300 mb-1"
              >
                {lang === 'id' ? 'Isi Diskusi / Resensi' : 'Discussion / Review Body'}
              </label>
              <textarea
                id="forum-body-input"
                rows={4}
                value={draftBody}
                onChange={(e) => setDraftBody(e.target.value)}
                placeholder={
                  lang === 'id'
                    ? 'Tuliskan ulasan sejarah, perbandingan tradisi, atau refleksi buku budaya Anda...'
                    : 'Write your historical analysis, tradition comparison, or cultural book review...'
                }
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100"
              />
            </div>

            <label className="flex items-center gap-2 text-xs text-stone-600 dark:text-stone-300 cursor-pointer">
              <input
                type="checkbox"
                checked={isAnonymous}
                onChange={(e) => setIsAnonymous(e.target.checked)}
                className="rounded accent-amber-700"
              />
              <Shield className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400" />
              <span>
                {lang === 'id'
                  ? 'Publikasikan sebagai Kontributor Anonim'
                  : 'Publish as Anonymous Contributor'}
              </span>
            </label>

            {authUser ? (
              <button
                type="submit"
                disabled={!draftBody.trim()}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg bg-amber-700 hover:bg-amber-800 text-white transition-colors cursor-pointer disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>
                  {lang === 'id' ? 'Publikasikan ke Forum Budaya' : 'Publish to Cultural Forum'}
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={openAccountModal}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg bg-amber-700 hover:bg-amber-800 text-white transition-colors cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>
                  {lang === 'id'
                    ? 'Masuk Akun vz.gay untuk Mengirim Diskusi'
                    : 'Sign In with vz.gay to Post Discussion'}
                </span>
              </button>
            )}
          </form>
        </section>

        {/* Right: Chronological Public Forum Feed (7 cols) */}
        <section
          aria-labelledby="forum-timeline-heading"
          className="lg:col-span-7 space-y-4"
        >
          {/* Topic Filter Strip */}
          <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 flex flex-wrap items-center justify-between gap-2">
            <h2 id="forum-timeline-heading" className="sr-only">
              {lang === 'id' ? 'Linimasa Diskusi Budaya' : 'Cultural Discussion Timeline'}
            </h2>
            <div className="flex flex-wrap items-center gap-1.5">
              {FORUM_TOPICS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSelectedTopic(t.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                    selectedTopic === t.id
                      ? 'bg-amber-700 text-white'
                      : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700'
                  }`}
                >
                  {lang === 'id' ? t.labelId : t.labelEn}
                </button>
              ))}
            </div>
            <span className="font-mono text-xs text-stone-500 dark:text-stone-400">
              {filteredPosts.length} {lang === 'id' ? 'kiriman' : 'posts'}
            </span>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-8 text-center space-y-3">
              <Sparkles className="w-7 h-7 text-amber-700 dark:text-amber-400 mx-auto" />
              <div className="space-y-1 max-w-md mx-auto">
                <h3 className="font-display text-base font-bold text-stone-900 dark:text-white">
                  {lang === 'id'
                    ? 'Belum Ada Kiriman di Forum Budaya'
                    : 'No Discussions Posted Yet'}
                </h3>
                <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                  {lang === 'id'
                    ? 'Linimasa produksi dimulai bersih tanpa kiriman tiruan. Masuk dengan akun Auth0 vz.gay Anda untuk memulai diskusi sejarah, bedah buku, atau pertukaran tradisi pertama.'
                    : 'Production timeline starts clean with zero dummy posts. Sign in with your vz.gay Auth0 account to start the first historical discussion, book review, or tradition exchange.'}
                </p>
              </div>
              {!authUser && (
                <button
                  type="button"
                  onClick={openAccountModal}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-amber-700 hover:bg-amber-800 text-white transition-colors cursor-pointer"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>{lang === 'id' ? 'Masuk Akun vz.gay' : 'Sign In (vz.gay)'}</span>
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredPosts.map((post) => (
                <article
                  key={post.id}
                  className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5 space-y-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 dark:text-stone-400">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-semibold text-stone-900 dark:text-white">
                        {post.authorName}
                      </span>
                      <span className="font-mono">{post.authorHandle}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-amber-800 dark:text-amber-400">
                        {getTopicLabel(post.topic)}
                      </span>
                      {post.regionLabel && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{post.regionLabel}</span>
                        </>
                      )}
                    </div>
                    <span className="font-mono text-[11px]">
                      {formatRelativeTime(post.createdAt, lang)}
                    </span>
                  </div>

                  {post.referenceWork && (
                    <p className="text-xs font-mono text-amber-800 dark:text-amber-400 flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 shrink-0" />
                      <span>{post.referenceWork}</span>
                    </p>
                  )}

                  <p className="text-sm text-stone-800 dark:text-stone-200 leading-relaxed whitespace-pre-line">
                    {post.body}
                  </p>

                  <div className="pt-3 border-t border-stone-100 dark:border-stone-800 flex items-center gap-4 text-xs">
                    <button
                      type="button"
                      onClick={() => {
                        if (!authUser) {
                          openAccountModal();
                          return;
                        }
                        toggleCultureAppreciation(post.id);
                      }}
                      className={`inline-flex items-center gap-1.5 font-semibold cursor-pointer ${
                        post.appreciatedByMe
                          ? 'text-amber-800 dark:text-amber-400'
                          : 'text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
                      }`}
                    >
                      <Heart
                        className={`w-3.5 h-3.5 ${post.appreciatedByMe ? 'fill-current' : ''}`}
                      />
                      <span>
                        {lang === 'id' ? 'Apresiasi' : 'Appreciate'} ({post.appreciations})
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setReplyingPostId((prev) => (prev === post.id ? null : post.id))
                      }
                      className="inline-flex items-center gap-1.5 font-semibold text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white cursor-pointer"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>
                        {lang === 'id' ? 'Tanggapi' : 'Reply'} ({post.replies.length})
                      </span>
                    </button>
                  </div>

                  {post.replies.length > 0 && (
                    <div className="pt-2 pl-4 border-l-2 border-stone-200 dark:border-stone-800 space-y-2">
                      {post.replies.map((rep) => (
                        <div key={rep.id} className="text-xs space-y-0.5">
                          <p className="text-stone-500 dark:text-stone-400">
                            <strong className="font-semibold text-stone-900 dark:text-white">
                              {rep.authorName}
                            </strong>{' '}
                            · {formatRelativeTime(rep.createdAt, lang)}
                          </p>
                          <p className="text-stone-700 dark:text-stone-300">{rep.body}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {replyingPostId === post.id && (
                    <div className="pt-2 flex items-center gap-2">
                      <input
                        type="text"
                        value={replyDraft}
                        onChange={(e) => setReplyDraft(e.target.value)}
                        placeholder={
                          lang === 'id' ? 'Tulis tanggapan diskusi...' : 'Write a reply...'
                        }
                        className="flex-1 px-3 py-1.5 text-xs rounded-lg border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-white"
                      />
                      <button
                        type="button"
                        onClick={() => handleSendReply(post.id)}
                        className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-amber-700 text-white cursor-pointer"
                      >
                        {lang === 'id' ? 'Kirim' : 'Send'}
                      </button>
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
