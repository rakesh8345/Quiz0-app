import React, { useState, useRef } from 'react';
import { UploadCloud, FileSpreadsheet, CheckCircle2, AlertCircle, RefreshCw, Download } from 'lucide-react';
import Papa from 'papaparse';
import { uploadQuestionsCsv } from '../../services/api';

const CsvUploader = ({ onUploadSuccess }) => {
  const [file, setFile] = useState(null);
  const [previewData, setPreviewData] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  const handleFile = (selectedFile) => {
    if (!selectedFile) return;

    if (!selectedFile.name.endsWith('.csv')) {
      setMessage({ type: 'error', text: 'Please select a valid .csv file' });
      return;
    }

    setFile(selectedFile);
    setMessage(null);

    // Parse preview with PapaParse
    Papa.parse(selectedFile, {
      header: true,
      preview: 5,
      skipEmptyLines: true,
      complete: (results) => {
        setPreviewData(results.data);
      },
      error: (error) => {
        setMessage({ type: 'error', text: `Preview error: ${error.message}` });
      },
    });
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    try {
      setUploading(true);
      setMessage(null);
      const res = await uploadQuestionsCsv(file);
      setMessage({
        type: 'success',
        text: `Success! ${res.count || 'Questions'} questions were added to the database.`,
      });
      setFile(null);
      setPreviewData([]);
      if (onUploadSuccess) onUploadSuccess();
    } catch (err) {
      setMessage({
        type: 'error',
        text: err.response?.data?.error || err.message || 'Failed to upload CSV questions',
      });
    } finally {
      setUploading(false);
    }
  };

  const downloadSampleTemplate = () => {
    const csvContent =
      'title,category,difficulty,option1,option2,option3,option4,correctAnswer,explanation\n' +
      '"What is React?","React","Easy","A JavaScript Library","A Database","An OS","A Language","A JavaScript Library","React is a declarative UI library."\n' +
      '"What is Node.js?","Node.js","Easy","JS Runtime","Web Browser","CSS Framework","Code Editor","JS Runtime","Node.js is an open-source JS runtime."';

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'tech_quiz_sample_template.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <FileSpreadsheet className="w-5 h-5 text-indigo-400" />
            Bulk CSV Question Uploader
          </h3>
          <p className="text-sm text-slate-400 mt-1">
            Upload questions in bulk. Supports title, category, difficulty, option1-4, correctAnswer, explanation.
          </p>
        </div>
        <button
          type="button"
          onClick={downloadSampleTemplate}
          className="px-3 py-2 text-xs font-semibold text-indigo-300 bg-indigo-950/60 border border-indigo-800/60 hover:bg-indigo-900/60 rounded-lg flex items-center gap-1.5 transition-colors self-start sm:self-auto"
        >
          <Download className="w-3.5 h-3.5" />
          Download Sample Template
        </button>
      </div>

      {/* Drag and Drop Zone */}
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
          dragActive
            ? 'border-indigo-500 bg-indigo-500/10'
            : 'border-slate-700 hover:border-slate-600 bg-slate-950/50'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".csv"
          className="hidden"
          onChange={(e) => handleFile(e.target.files[0])}
        />
        <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
          <UploadCloud className="w-6 h-6" />
        </div>
        <p className="text-sm font-medium text-slate-200">
          {file ? file.name : 'Click to upload or drag & drop questions.csv'}
        </p>
        <p className="text-xs text-slate-500 mt-1">
          {file ? `${(file.size / 1024).toFixed(1)} KB` : 'CSV format up to 10MB'}
        </p>
      </div>

      {/* Feedback Message */}
      {message && (
        <div
          className={`mt-4 p-4 rounded-xl flex items-start gap-3 text-sm ${
            message.type === 'success'
              ? 'bg-emerald-950/50 border border-emerald-800 text-emerald-300'
              : 'bg-rose-950/50 border border-rose-800 text-rose-300'
          }`}
        >
          {message.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-emerald-400 mt-0.5" />
          ) : (
            <AlertCircle className="w-5 h-5 flex-shrink-0 text-rose-400 mt-0.5" />
          )}
          <span>{message.text}</span>
        </div>
      )}

      {/* CSV Preview Table */}
      {previewData.length > 0 && (
        <div className="mt-6">
          <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Preview (First {previewData.length} Rows)
          </h4>
          <div className="overflow-x-auto rounded-lg border border-slate-800">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-800/70 text-slate-400">
                <tr>
                  <th className="p-2.5">Title</th>
                  <th className="p-2.5">Category</th>
                  <th className="p-2.5">Difficulty</th>
                  <th className="p-2.5">Correct Answer</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {previewData.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-800/30">
                    <td className="p-2.5 max-w-[200px] truncate">{row.title || '—'}</td>
                    <td className="p-2.5">{row.category || '—'}</td>
                    <td className="p-2.5">
                      <span className="px-2 py-0.5 rounded bg-slate-800 text-[10px]">
                        {row.difficulty || 'Medium'}
                      </span>
                    </td>
                    <td className="p-2.5 text-emerald-400 max-w-[150px] truncate">
                      {row.correctAnswer || '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => {
                setFile(null);
                setPreviewData([]);
              }}
              className="px-4 py-2 text-sm text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleUpload}
              disabled={uploading}
              className="px-5 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 rounded-lg shadow-lg shadow-indigo-600/20 flex items-center gap-2 transition-all"
            >
              {uploading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Importing to Database...
                </>
              ) : (
                <>
                  <UploadCloud className="w-4 h-4" />
                  Confirm & Ingest CSV
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CsvUploader;
