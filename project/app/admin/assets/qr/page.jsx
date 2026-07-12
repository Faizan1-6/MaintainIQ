'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/shared/DashboardLayout';
import { MOCK_ASSETS } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import {
  QrCode, Download, Printer, Search, CheckSquare, Square,
  Package, MapPin, Clock, User, Eye, RefreshCw, ScanLine,
} from 'lucide-react';

const QR_SCAN_HISTORY = [
  { id: 1, assetId: 'AST-001', assetName: 'Industrial Air Compressor A1', scannedBy: 'Mike Torres', date: '2025-01-08T14:30:00Z', action: 'Issue Reported' },
  { id: 2, assetId: 'AST-003', assetName: 'Forklift Toyota 8FBN', scannedBy: 'David Park', date: '2025-01-08T10:15:00Z', action: 'Asset Viewed' },
  { id: 3, assetId: 'AST-006', assetName: 'Server Rack - Primary DC', scannedBy: 'Alice Zhang', date: '2025-01-07T22:15:00Z', action: 'Issue Reported' },
  { id: 4, assetId: 'AST-002', assetName: 'CNC Milling Machine B3', scannedBy: 'Sarah Chen', date: '2025-01-07T09:00:00Z', action: 'Maintenance Updated' },
  { id: 5, assetId: 'AST-005', assetName: 'Conveyor Belt System E2', scannedBy: 'Robert Kim', date: '2025-01-06T15:10:00Z', action: 'Asset Viewed' },
];

function QrCodeMockup({ assetId, assetName, size = 120 }) {
  const seed = assetId.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const cells = 11;
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="border-2 border-slate-800 dark:border-slate-300 rounded p-2 bg-white"
        style={{ width: size + 16, height: size + 16 }}
      >
        <div
          className="grid"
          style={{
            gridTemplateColumns: `repeat(${cells}, 1fr)`,
            width: size,
            height: size,
            gap: 1,
          }}
        >
          {Array.from({ length: cells * cells }).map((_, i) => {
            const row = Math.floor(i / cells);
            const col = i % cells;
            const isFinder =
              (row < 3 && col < 3) ||
              (row < 3 && col >= cells - 3) ||
              (row >= cells - 3 && col < 3);
            const isData = ((seed * (i + 1) * 31) % 3) !== 0;
            const isOn = isFinder || isData;
            return (
              <div
                key={i}
                style={{
                  backgroundColor: isOn ? '#1e293b' : 'transparent',
                  width: '100%',
                  height: '100%',
                }}
              />
            );
          })}
        </div>
      </div>
      <div className="text-center">
        <p className="text-xs font-bold text-slate-700 dark:text-slate-200">{assetId}</p>
        <p className="text-xs text-slate-500 truncate max-w-[120px]">{assetName}</p>
      </div>
    </div>
  );
}

export default function QRManagementPage() {
  const [search, setSearch] = useState('');
  const [selectedAssets, setSelectedAssets] = useState([]);
  const [generated, setGenerated] = useState(false);
  const [printPreview, setPrintPreview] = useState(false);

  const filtered = MOCK_ASSETS.filter(a =>
    a.name.toLowerCase().includes(search.toLowerCase()) ||
    a.id.toLowerCase().includes(search.toLowerCase())
  );

  function toggleAsset(id) {
    setSelectedAssets(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
    setGenerated(false);
  }

  function toggleAll() {
    if (selectedAssets.length === filtered.length) {
      setSelectedAssets([]);
    } else {
      setSelectedAssets(filtered.map(a => a.id));
    }
    setGenerated(false);
  }

  const selectedAssetObjs = MOCK_ASSETS.filter(a => selectedAssets.includes(a.id));

  function handleGenerate() {
    if (selectedAssets.length === 0) return;
    setGenerated(true);
  }

  function handlePrint() {
    setPrintPreview(true);
    setTimeout(() => setPrintPreview(false), 2000);
  }

  return (
    <DashboardLayout title="QR Management" role="admin">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">QR Code Management</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">
            Generate, print, and track QR codes for your assets
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            className="gap-2"
            onClick={handlePrint}
            disabled={!generated}
          >
            <Printer className="w-4 h-4" /> Print Labels
          </Button>
          <Button
            className="gradient-brand text-white shadow-brand gap-2"
            onClick={handleGenerate}
            disabled={selectedAssets.length === 0}
          >
            <QrCode className="w-4 h-4" /> Generate QR ({selectedAssets.length})
          </Button>
        </div>
      </div>

      {printPreview && (
        <div className="mb-4 p-3 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-700 rounded-xl flex items-center gap-2 text-emerald-700 dark:text-emerald-400 text-sm">
          <Printer className="w-4 h-4" />
          Print dialog opened — {selectedAssetObjs.length} QR label(s) sent to printer.
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
        {/* Asset Selection */}
        <div className="xl:col-span-2 glass-card rounded-xl overflow-hidden">
          <div className="p-4 border-b border-slate-200 dark:border-slate-700">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-slate-800 dark:text-white text-sm">Select Assets</h3>
              <button
                onClick={toggleAll}
                className="text-xs text-blue-600 hover:text-blue-700 font-medium"
              >
                {selectedAssets.length === filtered.length ? 'Deselect All' : 'Select All'}
              </button>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
              <Input
                placeholder="Search assets..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="pl-8 text-sm h-8"
              />
            </div>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-700 max-h-[480px] overflow-y-auto">
            {filtered.map(asset => (
              <div
                key={asset.id}
                className={`flex items-center gap-3 p-3 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors ${selectedAssets.includes(asset.id) ? 'bg-blue-50 dark:bg-blue-900/20' : ''}`}
                onClick={() => toggleAsset(asset.id)}
              >
                <Checkbox
                  checked={selectedAssets.includes(asset.id)}
                  onCheckedChange={() => toggleAsset(asset.id)}
                  className="pointer-events-none"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 dark:text-white truncate">{asset.name}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs text-slate-400">{asset.id}</span>
                    <span className="text-slate-300 dark:text-slate-600">·</span>
                    <span className="text-xs text-slate-400 truncate">{asset.location}</span>
                  </div>
                </div>
                <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium flex-shrink-0 ${
                  asset.status === 'active' ? 'bg-emerald-100 text-emerald-700' :
                  asset.status === 'maintenance' ? 'bg-amber-100 text-amber-700' :
                  asset.status === 'critical' ? 'bg-red-100 text-red-700' :
                  'bg-slate-100 text-slate-500'
                }`}>
                  {asset.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* QR Preview */}
        <div className="xl:col-span-3 space-y-4">
          <div className="glass-card p-5 rounded-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-slate-800 dark:text-white text-sm flex items-center gap-2">
                <QrCode className="w-4 h-4 text-slate-500" /> QR Preview
              </h3>
              {generated && (
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="gap-1.5 text-xs h-7" onClick={() => setGenerated(false)}>
                    <RefreshCw className="w-3 h-3" /> Regenerate
                  </Button>
                  <Button size="sm" variant="outline" className="gap-1.5 text-xs h-7">
                    <Download className="w-3 h-3" /> Download All
                  </Button>
                </div>
              )}
            </div>

            {!generated ? (
              <div className="flex flex-col items-center justify-center py-16 text-slate-400 dark:text-slate-500">
                <QrCode className="w-16 h-16 mb-4 opacity-30" />
                <p className="text-sm font-medium">No QR codes generated yet</p>
                <p className="text-xs mt-1">Select assets and click Generate QR</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 p-2">
                {selectedAssetObjs.map(asset => (
                  <div key={asset.id} className="flex flex-col items-center">
                    <div className="bg-white border border-slate-200 dark:border-slate-600 rounded-xl p-3 shadow-sm">
                      <QrCodeMockup assetId={asset.id} assetName={asset.name} size={100} />
                      <div className="mt-2 pt-2 border-t border-slate-100 text-center">
                        <p className="text-xs text-slate-500 truncate max-w-[120px]">{asset.location}</p>
                      </div>
                    </div>
                    <div className="flex gap-1.5 mt-2">
                      <button className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 hover:text-blue-600 transition-colors">
                        <Download className="w-3.5 h-3.5" />
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 hover:text-slate-600 transition-colors">
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Print Layout Preview */}
          {generated && (
            <div className="glass-card p-5 rounded-xl">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-slate-800 dark:text-white text-sm flex items-center gap-2">
                  <Printer className="w-4 h-4 text-slate-500" /> Print Layout Preview
                </h3>
                <Button size="sm" className="gradient-brand text-white gap-1.5 text-xs h-7" onClick={handlePrint}>
                  <Printer className="w-3 h-3" /> Print QR Labels
                </Button>
              </div>
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-4">
                <div className="grid gap-3" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))' }}>
                  {selectedAssetObjs.map(asset => (
                    <div key={asset.id} className="border border-dashed border-slate-300 dark:border-slate-600 rounded p-2 flex flex-col items-center gap-1">
                      <QrCodeMockup assetId={asset.id} assetName={asset.name} size={80} />
                      <div className="text-center mt-1">
                        <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{asset.id}</p>
                        <p className="text-xs text-slate-500 leading-tight">{asset.name.slice(0, 20)}{asset.name.length > 20 ? '...' : ''}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* QR Scan History */}
      <div className="mt-6 glass-card rounded-xl overflow-hidden">
        <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex items-center gap-2">
          <ScanLine className="w-4 h-4 text-slate-500" />
          <h3 className="font-semibold text-slate-800 dark:text-white text-sm">QR Scan History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700">
                <th className="text-left p-3 text-xs font-semibold text-slate-500 dark:text-slate-400">Asset</th>
                <th className="text-left p-3 text-xs font-semibold text-slate-500 dark:text-slate-400">Scanned By</th>
                <th className="text-left p-3 text-xs font-semibold text-slate-500 dark:text-slate-400">Date & Time</th>
                <th className="text-left p-3 text-xs font-semibold text-slate-500 dark:text-slate-400">Action Taken</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
              {QR_SCAN_HISTORY.map(entry => (
                <tr key={entry.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                  <td className="p-3">
                    <p className="font-medium text-slate-800 dark:text-white">{entry.assetName}</p>
                    <p className="text-xs text-slate-400">{entry.assetId}</p>
                  </td>
                  <td className="p-3">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 text-xs flex items-center justify-center font-semibold">
                        {entry.scannedBy.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="text-slate-700 dark:text-slate-200">{entry.scannedBy}</span>
                    </div>
                  </td>
                  <td className="p-3 text-slate-500 dark:text-slate-400 text-xs">
                    {new Date(entry.date).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </td>
                  <td className="p-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      entry.action === 'Issue Reported' ? 'bg-red-100 text-red-700' :
                      entry.action === 'Maintenance Updated' ? 'bg-amber-100 text-amber-700' :
                      'bg-slate-100 text-slate-600'
                    }`}>
                      {entry.action}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
