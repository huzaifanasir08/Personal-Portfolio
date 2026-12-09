import React, { useEffect, useRef, useState } from 'react';
import { Camera, Clapperboard, Play, X, CalendarClock } from 'lucide-react';
import { PLink, useDemoToast } from '../../kit';
import { PHOTO_ICON, REJECTED_SAMPLES, SAFETY_DELAYS, SAMPLE_MEDIA, computeSchedule, fmtDateTime } from '../data';
import { AccountPicker, PrimaryButton, Section, Tip, inputCls, useApp } from '../ui';

let uidSeq = 0;
const withUid = (m) => ({ ...m, uid: ++uidSeq });

function TypeTab({ active, onClick, icon: Icon, title, sub, first }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex-1 flex items-center gap-4 h-[75px] px-5 sm:px-[34px] text-left transition-colors ${first ? 'rounded-l-[5px]' : 'rounded-r-[5px]'} ${
        active ? 'bg-[#2b69e9] text-white' : 'bg-white text-[#9b9b9b] hover:text-[#212121]'
      }`}
    >
      <Icon size={34} strokeWidth={1.3} className="shrink-0" />
      <span>
        <span className="block text-[18px] font-semibold leading-6">{title}</span>
        <span className="block text-[14px] leading-4">{sub}</span>
      </span>
    </button>
  );
}

export default function AddPost() {
  const { freeAccounts, addToQueue } = useApp();
  const toast = useDemoToast();

  const [postType, setPostType] = useState('post');
  const [media, setMedia] = useState(() => SAMPLE_MEDIA.slice(0, 5).map(withUid));
  const [cursor, setCursor] = useState(5);
  const [rejectIdx, setRejectIdx] = useState(0);
  const [progress, setProgress] = useState({});
  const [uploading, setUploading] = useState(false);
  const [caption, setCaption] = useState('New drop is live 🔥 Linen co-ords in 4 colours, sizes XS–XL. Tap the link in bio to shop.');
  const [hashtags, setHashtags] = useState('#summerstyle #lawnsuits #pkfashion #newarrivals');
  const [account, setAccount] = useState(freeAccounts[0] || null);
  const [postMode, setPostMode] = useState('delay');
  const [safetyDelay, setSafetyDelay] = useState(3);
  const [dailyTime, setDailyTime] = useState('07:00');
  const [result, setResult] = useState(null);
  const timer = useRef(null);

  useEffect(() => () => clearInterval(timer.current), []);

  const chooseFiles = () => {
    const pool = SAMPLE_MEDIA.filter((m) => (postType === 'reels' ? m.type === 'video' : true));
    const batch = [];
    let c = cursor;
    for (let i = 0; i < 3; i++) {
      batch.push(withUid(pool[c % pool.length]));
      c++;
    }
    setCursor(c);
    setMedia((prev) => [...prev, ...batch]);
    if (rejectIdx % 2 === 0) {
      const msg = REJECTED_SAMPLES[(rejectIdx / 2) % REJECTED_SAMPLES.length];
      setTimeout(() => toast(msg, 'error'), 300);
    }
    setRejectIdx((n) => n + 1);
  };

  const remove = (uid) => setMedia((prev) => prev.filter((m) => m.uid !== uid));

  const postNow = () => {
    if (!account) return toast('Please select an account first!', 'error');
    if (media.length === 0) return toast('Please select at least one media file!', 'error');
    if (caption.length > 2200) return toast('Caption is too long! (max 2200 characters)', 'error');
    if (caption.length < 1) return toast('Caption is too short!', 'error');
    if (hashtags.length > 120) return toast('Hashtags are too long! (max 120 characters)', 'error');
    if (hashtags.length < 1) return toast('Hashtags are too short!', 'error');
    if (!postMode) return toast('Please select a post mode (delay or daily)!', 'error');

    setUploading(true);
    setResult(null);
    toast('Uploading Media...', 'info');
    const items = media;
    let idx = 0;
    let pct = 0;
    timer.current = setInterval(() => {
      pct = Math.min(100, pct + 9 + Math.random() * 16);
      const cur = items[idx].uid;
      setProgress((prev) => ({ ...prev, [cur]: pct }));
      if (pct >= 100) {
        idx++;
        pct = 0;
        if (idx >= items.length) {
          clearInterval(timer.current);
          toast('All media uploaded!');
          setTimeout(() => toast('Saving Posts...', 'info'), 350);
          setTimeout(() => {
            const times = computeSchedule(items.length, postMode, safetyDelay, dailyTime);
            addToQueue(items, account, caption, hashtags, times);
            toast('🎉 Posts scheduled successfully!');
            setResult({ count: items.length, account: account.username, first: times[0], last: times[times.length - 1], mode: postMode });
            setMedia([]);
            setProgress({});
            setCaption('');
            setHashtags('');
            setPostMode('');
            setSafetyDelay(1);
            setDailyTime('07:00');
            setUploading(false);
          }, 1100);
        }
      }
    }, 90);
  };

  return (
    <div>
      {/* Post / Reels switcher */}
      <div className="flex rounded-[5px] shadow-[0_1px_3px_rgba(0,0,0,0.12),0_1px_2px_rgba(0,0,0,0.24)] mb-5">
        <TypeTab first active={postType === 'post'} onClick={() => setPostType('post')} icon={Camera} title="Add Post" sub="Photos / Videos" />
        <TypeTab active={postType === 'reels'} onClick={() => setPostType('reels')} icon={Clapperboard} title="Add Reels" sub="Videos / Reels" />
      </div>

      {result && (
        <div className="mb-5 flex flex-wrap items-center gap-3 rounded-[5px] border border-[#bfe8d2] bg-[#effaf4] px-4 py-3 text-[14px] text-[#1d6b43]">
          <CalendarClock size={18} />
          <span>
            <b>{result.count}</b> {result.count === 1 ? 'post' : 'posts'} queued for <b>{result.account}</b>: first at {fmtDateTime(result.first)}
            {result.count > 1 && <> · last at {fmtDateTime(result.last)}</>} (ET, with 1–15 min random jitter).
          </span>
          <PLink to="queue" className="ml-auto font-medium text-[#2b69e9] hover:underline">
            View in Post Queue →
          </PLink>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        {/* Media */}
        <Section title="Media" bodyClass="p-0">
          <div className="h-[596px] overflow-y-auto px-5 py-5 flex flex-col">
            {media.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-6">
                <img src={PHOTO_ICON} alt="" className="w-[110px] opacity-40" />
                <p className="text-[13px] text-[#9b9b9b] -mt-2">
                  {postType === 'reels' ? 'Videos only · 3s–60min · 4:5 to 1.91:1 · max 200MB' : 'Photos & videos · 320–1440px wide · 4:5 to 1.91:1 · max 8MB per image'}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                {media.map((m) => (
                  <div key={m.uid} className="relative border border-[#e6e6e6] p-2 rounded-md shadow-sm bg-white">
                    <div className="relative h-32 rounded overflow-hidden bg-[#eee]">
                      <img src={m.url} alt={m.name} className="w-full h-full object-cover" />
                      {m.type === 'video' && (
                        <>
                          <span className="absolute inset-0 flex items-center justify-center">
                            <span className="w-9 h-9 rounded-full bg-black/55 text-white flex items-center justify-center">
                              <Play size={16} fill="currentColor" />
                            </span>
                          </span>
                          <span className="absolute bottom-1 right-1 text-[11px] text-white bg-black/60 rounded px-1">{m.duration}</span>
                        </>
                      )}
                    </div>
                    <button
                      type="button"
                      disabled={uploading}
                      onClick={() => remove(m.uid)}
                      className="absolute top-1 right-1 w-6 h-6 rounded-full bg-[#860000] hover:bg-red-600 text-white flex items-center justify-center shadow disabled:opacity-50"
                      aria-label="Remove"
                    >
                      <X size={13} />
                    </button>
                    <div className="mt-2 text-[12px] text-[#555] truncate" title={m.name}>
                      {m.name}
                    </div>
                    <div className="mt-1 text-[12px] text-gray-600 h-[18px] flex items-center">
                      {progress[m.uid] ? (
                        <div className="w-full bg-gray-200 rounded-full h-2.5">
                          <div className="bg-blue-600 h-2.5 rounded-full transition-[width] duration-100" style={{ width: `${progress[m.uid]}%` }} />
                        </div>
                      ) : (
                        'Not uploaded'
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
            <div className="text-center pb-1">
              <button
                type="button"
                onClick={chooseFiles}
                disabled={uploading}
                className="rounded-lg bg-[#2b68e7] hover:bg-[#1f55c4] border border-[#2a67e4] text-white font-medium px-[30px] py-[6px] disabled:opacity-60"
              >
                Choose files
              </button>
            </div>
          </div>
        </Section>

        {/* Post details */}
        <Section title="Post Details" bodyClass="p-0 flex flex-col h-[596px]">
          <div className="flex-1 overflow-y-auto px-5 pb-4 text-left">
            <Tip>Caption</Tip>
            <div className="relative">
              <textarea
                className={`${inputCls} !h-auto min-h-[84px] resize-y py-2.5`}
                maxLength={2200}
                placeholder="Write a caption"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
              />
              <span className="absolute bottom-1.5 right-3 text-[11px] text-[#9b9b9b]">{caption.length} / 2200</span>
            </div>

            <Tip>Hashtags</Tip>
            <textarea
              className={`${inputCls} !h-auto min-h-[50px] resize-y py-2.5`}
              placeholder="#example #hashtag"
              value={hashtags}
              onChange={(e) => setHashtags(e.target.value)}
            />

            <Tip>Select account for this posting</Tip>
            <AccountPicker accounts={freeAccounts} selected={account} onSelect={setAccount} placeholder="Select accounts..." width="w-[360px]" />
            {account && (
              <div className="mt-2.5 text-[14px] text-[#555]">
                Selected: <strong className="text-[#212121]">{account.username}</strong>
              </div>
            )}

            <Tip>Select one of these</Tip>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-[#212121]/70">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="accent-[#2b69e9] w-4 h-4" checked={postMode === 'delay'} onChange={() => setPostMode('delay')} />
                Post with specific time delay
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="accent-[#2b69e9] w-4 h-4" checked={postMode === 'daily'} onChange={() => setPostMode('daily')} />
                Post on specific time daily
              </label>
            </div>

            {postMode === 'delay' && (
              <>
                <Tip>Safety delay between similar posts</Tip>
                <select className={inputCls} value={safetyDelay} onChange={(e) => setSafetyDelay(Number(e.target.value))}>
                  {SAFETY_DELAYS.map((d) => (
                    <option key={d.value} value={d.value}>
                      {d.label}
                    </option>
                  ))}
                </select>
              </>
            )}
            {postMode === 'daily' && (
              <>
                <Tip>Select time to post daily</Tip>
                <input type="time" className={inputCls} value={dailyTime} onChange={(e) => setDailyTime(e.target.value)} />
              </>
            )}
          </div>
          <div className="p-5 pt-3 border-t border-[#f0f0f0]">
            <PrimaryButton className="w-full" onClick={postNow} disabled={uploading}>
              {uploading ? 'Uploading...' : 'Post now'}
            </PrimaryButton>
          </div>
        </Section>
      </div>
    </div>
  );
}
