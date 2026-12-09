import React, { useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDemoToast, usePreviewPath } from '../../kit';
import { LOGO, SWATCHES, makeSwatchImage, readColour } from '../data';
import { useDyeBot } from '../state';

const btn = 'w-full md:w-[60%] px-2 py-4 text-[.9rem] text-white rounded-lg font-semibold transition-colors disabled:opacity-70';

function Swatch({ rgb, className = 'w-10 h-10' }) {
  return <span className={`inline-block rounded-md border border-black/20 ${className}`} style={{ backgroundColor: `rgb(${rgb.join(',')})` }} />;
}

export default function InputForm() {
  const [previewURL, setPreviewURL] = useState('');
  const [fileName, setFileName] = useState('');
  const [sampleType, setSampleType] = useState('input');
  const [validationValue, setValidationValue] = useState(0);
  const [status, setStatus] = useState(null);
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const fileRef = useRef(null);
  const toast = useDemoToast();
  const navigate = useNavigate();
  const p = usePreviewPath();
  const { logs, submitInput, submitValidation, setLoggedIn } = useDyeBot();

  const swatchImages = useMemo(() => SWATCHES.map((s) => ({ ...s, src: makeSwatchImage(s.rgb) })), []);
  const openIds = logs.filter((l) => !l.is_validated).map((l) => l.id);

  const resetForm = () => {
    setPreviewURL('');
    setFileName('');
    setSampleType('input');
    setValidationValue(0);
    if (fileRef.current) fileRef.current.value = null;
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setStatus(null);
    setResult(null);
    if (file && file.type.startsWith('image/')) {
      setPreviewURL(URL.createObjectURL(file));
      setFileName(file.name);
    } else {
      setPreviewURL('');
      setFileName('');
    }
  };

  const pickSwatch = (s) => {
    if (fileRef.current) fileRef.current.value = null;
    setPreviewURL(s.src);
    setFileName(`${s.name.toLowerCase()}-sample.jpg`);
    setStatus(null);
    setResult(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!previewURL) {
      setStatus({ text: '⚠️ Please select a file to upload.', error: true });
      return;
    }
    setBusy(true);
    setResult(null);
    try {
      const [baseRgb] = await Promise.all([readColour(previewURL), new Promise((r) => setTimeout(r, 900))]);
      if (sampleType === 'input') {
        const out = submitInput(baseRgb);
        setResult({ type: 'input', ...out });
        setStatus({ text: '✅ Sample uploaded successfully!', error: false });
        toast('Processing Completed');
        resetForm();
        // The real app polls the dispenser every 3 s and confirms when the colour is mixed.
        setTimeout(() => toast('Color dispensed successfully!', 'info'), 3000);
      } else {
        const out = submitValidation(validationValue, baseRgb);
        if (out.error) {
          setStatus({ text: `❌ ${out.error}`, error: true });
          toast('Something went wrong.', 'error');
        } else {
          setResult({ type: 'validation', ...out });
          setStatus({ text: '✅ Sample uploaded successfully!', error: false });
          toast('Processing Completed');
          resetForm();
        }
      }
    } catch {
      setStatus({ text: '❌ An error occurred. Please try again.', error: true });
      toast('Something went wrong.', 'error');
    } finally {
      setBusy(false);
    }
  };

  const fmt = (arr) => arr.map((v) => (v > 0 ? `+${v}` : v)).join(', ');

  return (
    <div className="px-4 py-[50px]">
      <div className="w-full md:w-[50vw] max-w-[760px] mx-auto px-4 py-5 md:px-6 md:py-8 bg-white rounded-2xl shadow-[0_12px_30px_rgba(0,0,0,0.08)] text-center">
        <img src={LOGO} alt="Logo" className="h-[10em] mx-auto -mb-[50px]" />
        <h2 className="text-[22px] md:text-[26px] font-bold mb-6 text-[#1f2937]">Smart LeatherDyeBot</h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="text-left">
            <label className="block mb-1.5 font-semibold text-[#4b5563]">Upload Photo</label>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="p-2.5 w-full rounded-lg border border-[#d1d5db] bg-[#f9fafb] text-[#374151] text-sm"
            />
            <div className="mt-3">
              <div className="text-xs text-[#6b7280] mb-2">No photo handy? Use a demo leather swatch:</div>
              <div className="flex flex-wrap gap-2">
                {swatchImages.map((s) => (
                  <button
                    key={s.name}
                    type="button"
                    onClick={() => pickSwatch(s)}
                    className="flex items-center gap-2 pl-1 pr-3 py-1 rounded-full border border-[#e5e7eb] bg-[#f9fafb] hover:border-[#2563eb] text-xs font-semibold text-[#374151]"
                  >
                    <img src={s.src} alt="" className="w-6 h-6 rounded-full object-cover" />
                    {s.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {previewURL && (
            <div className="mx-auto p-2.5 border border-[#e5e7eb] rounded-md bg-[#f3f4f6] max-w-[220px]">
              <img src={previewURL} alt="Preview" className="w-full h-auto rounded-md" />
              {fileName && <div className="text-[11px] text-[#6b7280] mt-1.5 truncate">{fileName}</div>}
            </div>
          )}

          <div className="flex justify-evenly text-[15px] text-[#374151]">
            <label className="cursor-pointer">
              <input type="radio" value="input" checked={sampleType === 'input'} onChange={() => setSampleType('input')} />
              <span className="ml-1.5">Input Sample</span>
            </label>
            <label className="cursor-pointer">
              <input
                type="radio"
                value="validation"
                checked={sampleType === 'validation'}
                onChange={() => {
                  setSampleType('validation');
                  setValidationValue(openIds[0] || 0);
                }}
              />
              <span className="ml-1.5">Validation Sample</span>
            </label>
          </div>

          {sampleType === 'validation' && (
            <div className="text-left">
              <label className="block mb-1.5 font-semibold text-[#4b5563]">Validation Sample ID</label>
              <input
                type="number"
                min="0"
                value={validationValue}
                onChange={(e) => setValidationValue(parseInt(e.target.value, 10) || 0)}
                className="p-2.5 w-full rounded-lg border border-[#d1d5db] bg-[#f9fafb] text-[#374151]"
              />
              <div className="text-xs text-[#6b7280] mt-1.5">
                Unvalidated log IDs: {openIds.length ? openIds.join(', ') : 'none'}
              </div>
            </div>
          )}

          <div className="flex flex-col md:flex-row items-center justify-center md:justify-between gap-2.5 mt-5">
            <button type="submit" disabled={busy} className={`${btn} bg-[#2563eb] hover:bg-[#1d4ed8]`}>
              {busy ? 'Processing...' : 'Submit Sample'}
            </button>
            <button type="button" onClick={() => navigate(p('prediction-logs'))} className={`${btn} bg-[#2563eb] hover:bg-[#1d4ed8]`}>
              Go to Dashboard
            </button>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-center md:justify-between gap-2.5 mt-2.5">
            <button
              type="button"
              onClick={() => toast('Opens the Django admin password page (disabled in the demo).', 'info')}
              className={`${btn} bg-[#2563eb] hover:bg-[#1d4ed8]`}
            >
              Change Password
            </button>
            <button
              type="button"
              onClick={() => {
                setLoggedIn(false);
                navigate(p('login'));
              }}
              className={`${btn} bg-[#ab0000] hover:bg-[#8f0000]`}
            >
              Logout
            </button>
          </div>

          {status && (
            <p className="mt-3 text-[15px] font-medium" style={{ color: status.error ? '#ef4444' : '#10b981' }}>
              {status.text}
            </p>
          )}

          {result?.type === 'input' && (
            <div className="flex items-center gap-4 text-left p-4 rounded-xl border border-[#e5e7eb] bg-[#f9fafb]">
              <Swatch rgb={result.rgb} className="w-14 h-14 shrink-0" />
              <div className="text-sm text-[#374151]">
                <div className="font-bold text-[#1f2937]">
                  Predicted dye: RGB({result.rgb.join(', ')}) · log #{result.id}
                </div>
                <div className="text-[#6b7280]">
                  {result.correctedFrom
                    ? `Corrected by (${fmt(result.correctedFrom.difference)}) learned from validated log #${result.correctedFrom.id}.`
                    : result.message}
                </div>
              </div>
            </div>
          )}

          {result?.type === 'validation' && (
            <div className="text-left p-4 rounded-xl border border-[#e5e7eb] bg-[#f9fafb] text-sm text-[#374151]">
              <div className="font-bold text-[#1f2937]">{result.message}</div>
              <div className="text-[#6b7280]">
                Log #{result.id} is now validated. Difference stored: ({fmt(result.difference)}).
              </div>
            </div>
          )}
        </form>
        <footer className="mt-9 text-[13px] text-[#9ca3af]">© 2025 AttarProjects. All rights reserved.</footer>
      </div>
    </div>
  );
}
