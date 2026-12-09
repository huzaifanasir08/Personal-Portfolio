import React from 'react';
import { useNavigate } from 'react-router-dom';
import { usePreviewPath } from '../../kit';
import { useDyeBot } from '../state';

const th = 'bg-[#eee] p-3 border border-[#ccc] font-semibold text-[#333] whitespace-nowrap';
const td = 'p-3 border border-[#ddd] text-center text-[#555]';

export default function Logs() {
  const { logs } = useDyeBot();
  const navigate = useNavigate();
  const p = usePreviewPath();

  return (
    <div className="min-h-screen flex justify-center items-start px-4 py-16">
      <div className="bg-white p-[30px] rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.1)] w-full max-w-[900px] flex flex-col gap-5">
        <h2 className="text-[32px] font-bold text-[#11193a]">Prediction Logs Dashboard</h2>

        <button
          type="button"
          onClick={() => navigate(p(''))}
          className="self-start px-5 py-2.5 bg-[#021668] hover:bg-[#03218f] text-white rounded-md text-base font-semibold transition-colors"
        >
          Go to Input Form
        </button>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr>
                {['ID', 'Predicted', 'Red', 'Green', 'Blue', 'Swatch', 'Difference', 'Validated', 'Timestamp'].map((h) => (
                  <th key={h} className={th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <tr key={log.id}>
                  <td className={td}>{log.id}</td>
                  <td className={td}>{log.predicted.join(', ')}</td>
                  <td className={td}>{log.red}</td>
                  <td className={td}>{log.green}</td>
                  <td className={td}>{log.blue}</td>
                  <td className={td}>
                    <span
                      className="inline-block w-10 h-5 rounded border border-[#aaa] align-middle"
                      style={{ backgroundColor: `rgb(${log.red}, ${log.green}, ${log.blue})` }}
                    />
                  </td>
                  <td className={td}>{log.difference.join(', ')}</td>
                  <td className={td}>{log.is_validated ? '✅' : '❌'}</td>
                  <td className={`${td} whitespace-nowrap`}>{new Date(log.timestamp.replace(' ', 'T')).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
