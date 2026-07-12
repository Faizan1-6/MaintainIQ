'use client';

import { useState, useRef } from 'react';
import DashboardLayout from '@/components/shared/DashboardLayout';
import { MOCK_ASSETS } from '@/lib/mock-data';
import { ASSET_CATEGORIES, DEPARTMENTS } from '@/lib/constants';
import { Button } from '@/components/ui/button';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import {
  Download, Upload, FileText, FileSpreadsheet, FileJson,
  CheckCircle2, AlertCircle, Clock, ChevronRight, X,
  Table2, FilePlus2, History, CloudUpload, BarChart3,
} from 'lucide-react';

const IMPORT_HISTORY = [
  { id: 1, filename: 'assets_batch_jan2025.csv', date: '2025-01-05T10:30:00Z', rows: 45, success: 43, errors: 2, status: 'completed' },
  { id: 2, filename: 'warehouse_inventory.xlsx', date: '2024-12-20T14:00:00Z', rows: 128, success: 128, errors: 0, status: 'completed' },
  { id: 3, filename: 'asset_export_dec.json', date: '2024-12-01T09:15:00Z', rows: 67, success: 60, errors: 7, status: 'partial' },
];

const PREVIEW_ROWS = [
  { id: 'AST-NEW-001', name: 'Hydraulic Press A', category: 'Mechanical', location: 'Building A', department: 'Manufacturing', status: 'active' },
  { id: 'AST-NEW-002', name: 'Cooling Tower Unit', category: 'HVAC', location: 'Rooftop', department: 'Facilities', status: 'active' },
  { id: 'AST-NEW-003', name: 'Laser Cutter XL', category: 'Machinery', location: 'Workshop B', department: 'Production', status: 'maintenance' },
  { id: 'AST-NEW-004', name: 'Emergency Generator 2', category: 'Electrical', location: 'Generator Room', department: 'Facilities', status: 'inactive' },
  { id: 'AST-NEW-005', name: 'Network Switch Core', category: 'IT Equipment', location: 'Data Center', department: 'IT', status: 'active' },
];

const FIELD_MAPPING = [
  { source: 'Asset ID', target: 'id', required: true, matched: true },
  { source: 'Asset Name', target: 'name', required: true, matched: true },
  { source: 'Category', target: 'category', required: true, matched: true },
  { source: 'Location', target: 'location', required: false, matched: true },
  { source: 'Department', target: 'department', required: false, matched: true },
  { source: 'Status', target: 'status', required: false, matched: true },
  { source: 'Purchase Price', target: 'purchasePrice', required: false, matched: false },
];

export default function ImportExportPage() {
  const [exportFormat, setExportFormat] = useState('csv');
  const [exportCategory, setExportCategory] = useState('all');
  const [exportStatus, setExportStatus] = useState('all');
  const [exporting, setExporting] = useState(false);
  const [exportDone, setExportDone] = useState(false);

  const [dragOver, setDragOver] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [importing, setImporting] = useState(false);
  const [importDone, setImportDone] = useState(false);
  const fileRef = useRef(null);

  function handleExport() {
    setExporting(true);
    setExportDone(false);
    setTimeout(() => {
      setExporting(false);
      setExportDone(true);
    }, 1500);
  }

  function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (file) setUploadedFile(file);
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) setUploadedFile(file);
  }

  function handleImport() {
    if (!uploadedFile) return;
    setImporting(true);
    setImportDone(false);
    setTimeout(() => {
      setImporting(false);
      setImportDone(true);
    }, 2000);
  }

  const exportCount = MOCK_ASSETS.filter(a =>
    (exportCategory === 'all' || a.category === exportCategory) &&
    (exportStatus === 'all' || a.status === exportStatus)
  ).length;

  return (
    <DashboardLayout title="Import / Export" role="admin">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Import / Export Assets</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">
          Bulk import or export asset data in multiple formats
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Export Section */}
        <div className="glass-card p-6 rounded-xl">
          <div className="flex items-center gap-2 mb-5">
            <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
              <Download className="w-4 h-4 text-blue-600" />
            </div>
            <h2 className="font-bold text-slate-800 dark:text-white">Export Assets</h2>
          </div>

          {/* Format Selection */}
          <div className="mb-4">
            <Label className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2 block">Export Format</Label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { value: 'csv', label: 'CSV', icon: FileText, desc: 'Spreadsheet compatible' },
                { value: 'excel', label: 'Excel', icon: FileSpreadsheet, desc: '.xlsx format' },
                { value: 'json', label: 'JSON', icon: FileJson, desc: 'API / developer' },
              ].map(fmt => {
                const Icon = fmt.icon;
                return (
                  <button
                    key={fmt.value}
                    onClick={() => setExportFormat(fmt.value)}
                    className={`p-3 rounded-xl border-2 text-left transition-all ${
                      exportFormat === fmt.value
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <Icon className={`w-4 h-4 mb-1 ${exportFormat === fmt.value ? 'text-blue-600' : 'text-slate-400'}`} />
                    <p className={`text-sm font-semibold ${exportFormat === fmt.value ? 'text-blue-600' : 'text-slate-700 dark:text-slate-200'}`}>{fmt.label}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{fmt.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Filters */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div>
              <Label className="text-xs font-medium mb-1.5 block">Category Filter</Label>
              <Select value={exportCategory} onValueChange={setExportCategory}>
                <SelectTrigger className="h-9 text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {ASSET_CATEGORIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs font-medium mb-1.5 block">Status Filter</Label>
              <Select value={exportStatus} onValueChange={setExportStatus}>
                <SelectTrigger className="h-9 text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="maintenance">Maintenance</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg mb-4">
            <span className="text-sm text-slate-600 dark:text-slate-300">Matching assets:</span>
            <span className="font-bold text-slate-900 dark:text-white">{exportCount} records</span>
          </div>

          {exportDone && (
            <div className="flex items-center gap-2 p-3 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-700 rounded-lg mb-3 text-sm text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
              Download started — {exportCount} assets exported as .{exportFormat}
            </div>
          )}

          <Button
            className="w-full gradient-brand text-white gap-2"
            onClick={handleExport}
            disabled={exporting}
          >
            {exporting ? (
              <><Clock className="w-4 h-4 animate-spin" /> Preparing Export...</>
            ) : (
              <><Download className="w-4 h-4" /> Export {exportCount} Assets</>
            )}
          </Button>
        </div>

        {/* Import Section */}
        <div className="glass-card p-6 rounded-xl">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                <Upload className="w-4 h-4 text-emerald-600" />
              </div>
              <h2 className="font-bold text-slate-800 dark:text-white">Import Assets</h2>
            </div>
            <Button variant="outline" size="sm" className="gap-1.5 text-xs">
              <Download className="w-3 h-3" /> Template
            </Button>
          </div>

          {/* Drag & Drop */}
          <div
            className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all mb-4 ${
              dragOver
                ? 'border-blue-400 bg-blue-50 dark:bg-blue-900/20'
                : uploadedFile
                ? 'border-emerald-400 bg-emerald-50 dark:bg-emerald-900/20'
                : 'border-slate-300 dark:border-slate-600 hover:border-blue-400 hover:bg-slate-50 dark:hover:bg-slate-700/30'
            }`}
            onDragOver={e => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            onClick={() => fileRef.current?.click()}
          >
            <input ref={fileRef} type="file" accept=".csv,.xlsx,.json" className="hidden" onChange={handleFileChange} />
            {uploadedFile ? (
              <>
                <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
                <p className="font-semibold text-emerald-700 dark:text-emerald-400 text-sm">{uploadedFile.name}</p>
                <p className="text-xs text-slate-400 mt-1">{(uploadedFile.size / 1024).toFixed(1)} KB · Click to change</p>
              </>
            ) : (
              <>
                <CloudUpload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <p className="text-sm font-medium text-slate-600 dark:text-slate-300">Drop your file here or click to browse</p>
                <p className="text-xs text-slate-400 mt-1">Supports CSV, Excel (.xlsx), and JSON</p>
              </>
            )}
          </div>

          {/* Field Mapping */}
          {uploadedFile && (
            <div className="mb-4">
              <Label className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2 block">Field Mapping</Label>
              <div className="space-y-1.5 max-h-[160px] overflow-y-auto">
                {FIELD_MAPPING.map(f => (
                  <div key={f.source} className="flex items-center justify-between py-1 px-2 bg-slate-50 dark:bg-slate-800 rounded text-xs">
                    <span className="text-slate-500 w-28">{f.source}</span>
                    <ChevronRight className="w-3 h-3 text-slate-400" />
                    <span className="text-slate-700 dark:text-slate-200 w-28">{f.target}</span>
                    <span className={`px-1.5 py-0.5 rounded-full font-medium ${f.matched ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                      {f.matched ? '✓ Matched' : '⚠ Unmapped'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {importDone && (
            <div className="flex items-center gap-2 p-3 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-700 rounded-lg mb-3 text-sm text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
              Import complete — 5 assets added successfully
            </div>
          )}

          <Button
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white gap-2"
            onClick={handleImport}
            disabled={!uploadedFile || importing}
          >
            {importing ? (
              <><Clock className="w-4 h-4 animate-spin" /> Importing...</>
            ) : (
              <><Upload className="w-4 h-4" /> Import Assets</>
            )}
          </Button>
        </div>
      </div>

      {/* Import Preview Table */}
      {uploadedFile && (
        <div className="glass-card rounded-xl overflow-hidden mb-6">
          <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex items-center gap-2">
            <Table2 className="w-4 h-4 text-slate-500" />
            <h3 className="font-semibold text-slate-800 dark:text-white text-sm">Import Preview — First 5 Rows</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
                  {['ID', 'Name', 'Category', 'Location', 'Department', 'Status'].map(h => (
                    <th key={h} className="text-left p-3 text-xs font-semibold text-slate-500 dark:text-slate-400">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
                {PREVIEW_ROWS.map(row => (
                  <tr key={row.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                    <td className="p-3 text-slate-500 dark:text-slate-400 font-mono text-xs">{row.id}</td>
                    <td className="p-3 font-medium text-slate-800 dark:text-white">{row.name}</td>
                    <td className="p-3 text-slate-600 dark:text-slate-300">{row.category}</td>
                    <td className="p-3 text-slate-600 dark:text-slate-300">{row.location}</td>
                    <td className="p-3 text-slate-600 dark:text-slate-300">{row.department}</td>
                    <td className="p-3">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        row.status === 'active' ? 'bg-emerald-100 text-emerald-700' :
                        row.status === 'maintenance' ? 'bg-amber-100 text-amber-700' :
                        'bg-slate-100 text-slate-500'
                      }`}>{row.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Import History */}
      <div className="glass-card rounded-xl overflow-hidden">
        <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex items-center gap-2">
          <History className="w-4 h-4 text-slate-500" />
          <h3 className="font-semibold text-slate-800 dark:text-white text-sm">Import History</h3>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-slate-700/50">
          {IMPORT_HISTORY.map(entry => (
            <div key={entry.id} className="flex items-center gap-4 p-4 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                entry.status === 'completed' ? 'bg-emerald-100' : 'bg-amber-100'
              }`}>
                {entry.status === 'completed' ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-amber-600" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-800 dark:text-white">{entry.filename}</p>
                <p className="text-xs text-slate-400 mt-0.5">
                  {new Date(entry.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{entry.rows} rows</p>
                <p className="text-xs text-slate-400">
                  <span className="text-emerald-600">{entry.success} ok</span>
                  {entry.errors > 0 && <span className="text-red-500 ml-1">{entry.errors} errors</span>}
                </p>
              </div>
              <span className={`text-xs px-2.5 py-1 rounded-full font-medium flex-shrink-0 ${
                entry.status === 'completed' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
              }`}>
                {entry.status === 'completed' ? 'Completed' : 'Partial'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
