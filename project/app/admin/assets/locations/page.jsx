'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/shared/DashboardLayout';
import { MOCK_LOCATIONS, MOCK_ASSETS } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from '@/components/ui/dialog';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import {
  MapPin, Building2, Plus, Edit2, Trash2, Package, Search,
  Warehouse, Server, Wrench, Factory, LayoutGrid, Map,
} from 'lucide-react';

const TYPE_CONFIG = {
  Production: { color: 'bg-blue-100 text-blue-700', icon: Factory },
  Workshop: { color: 'bg-purple-100 text-purple-700', icon: Wrench },
  Warehouse: { color: 'bg-amber-100 text-amber-700', icon: Warehouse },
  'Mechanical Room': { color: 'bg-orange-100 text-orange-700', icon: Wrench },
  'IT Room': { color: 'bg-indigo-100 text-indigo-700', icon: Server },
  Office: { color: 'bg-emerald-100 text-emerald-700', icon: Building2 },
};

const LOCATION_TYPES = ['Production', 'Workshop', 'Warehouse', 'Mechanical Room', 'IT Room', 'Office'];

const MAP_POSITIONS = [
  { id: 'LOC-001', x: 15, y: 20, label: 'A' },
  { id: 'LOC-002', x: 55, y: 20, label: 'B' },
  { id: 'LOC-003', x: 80, y: 45, label: 'C' },
  { id: 'LOC-004', x: 55, y: 65, label: 'D' },
  { id: 'LOC-005', x: 20, y: 65, label: 'E' },
  { id: 'LOC-006', x: 38, y: 42, label: 'F' },
];

export default function LocationsPage() {
  const [locations, setLocations] = useState(MOCK_LOCATIONS);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [editLocation, setEditLocation] = useState(null);
  const [hoveredPin, setHoveredPin] = useState(null);
  const [form, setForm] = useState({ name: '', building: '', type: 'Production', capacity: 100 });

  const filtered = locations.filter(l => {
    const q = search.toLowerCase();
    return (
      (l.name.toLowerCase().includes(q) || l.building.toLowerCase().includes(q)) &&
      (typeFilter === 'All' || l.type === typeFilter)
    );
  });

  const maxAssets = Math.max(...locations.map(l => l.assetCount), 1);

  function openAdd() {
    setEditLocation(null);
    setForm({ name: '', building: '', type: 'Production', capacity: 100 });
    setShowModal(true);
  }

  function openEdit(loc) {
    setEditLocation(loc);
    setForm({ name: loc.name, building: loc.building, type: loc.type, capacity: loc.capacity || 100 });
    setShowModal(true);
  }

  function handleSave() {
    if (editLocation) {
      setLocations(locations.map(l => l.id === editLocation.id ? { ...l, ...form } : l));
    } else {
      setLocations([...locations, {
        id: `LOC-${String(locations.length + 1).padStart(3, '0')}`,
        ...form,
        assetCount: 0,
      }]);
    }
    setShowModal(false);
  }

  function handleDelete(id) {
    setLocations(locations.filter(l => l.id !== id));
  }

  return (
    <DashboardLayout title="Locations" role="admin">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Locations</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">{locations.length} locations across {new Set(locations.map(l => l.building)).size} buildings</p>
        </div>
        <Button className="gradient-brand text-white shadow-brand gap-2" onClick={openAdd}>
          <Plus className="w-4 h-4" /> Add Location
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative flex-1 min-w-[200px] max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input
            placeholder="Search locations..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {['All', ...LOCATION_TYPES].map(t => (
            <button
              key={t}
              onClick={() => setTypeFilter(t)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                typeFilter === t
                  ? 'gradient-brand text-white shadow-brand'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Location Cards */}
        <div className="xl:col-span-2 space-y-4">
          {filtered.map(loc => {
            const typeConf = TYPE_CONFIG[loc.type] || TYPE_CONFIG['Office'];
            const TypeIcon = typeConf.icon;
            const occupancyPct = Math.min(100, Math.round((loc.assetCount / (loc.capacity || 200)) * 100));
            const locationAssets = MOCK_ASSETS.filter(a => a.location === loc.name);
            return (
              <div key={loc.id} className="glass-card p-5 rounded-xl card-hover">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-slate-700 flex items-center justify-center">
                      <TypeIcon className="w-5 h-5 text-slate-600 dark:text-slate-300" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-slate-800 dark:text-white">{loc.name}</h3>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${typeConf.color}`}>{loc.type}</span>
                      </div>
                      <div className="flex items-center gap-1 mt-0.5">
                        <Building2 className="w-3 h-3 text-slate-400" />
                        <span className="text-xs text-slate-400">{loc.building}</span>
                        <span className="text-slate-300 dark:text-slate-600 mx-1">·</span>
                        <span className="text-xs text-slate-400">{loc.id}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <button onClick={() => openEdit(loc)} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 hover:text-blue-600 transition-colors">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button onClick={() => handleDelete(loc.id)} className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-400 hover:text-red-600 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mt-4">
                  <div className="text-center p-2 bg-slate-50 dark:bg-slate-800 rounded-lg">
                    <p className="text-xl font-bold text-slate-900 dark:text-white">{loc.assetCount}</p>
                    <p className="text-xs text-slate-400">Assets</p>
                  </div>
                  <div className="text-center p-2 bg-slate-50 dark:bg-slate-800 rounded-lg">
                    <p className="text-xl font-bold text-emerald-600">{locationAssets.filter(a => a.status === 'active').length}</p>
                    <p className="text-xs text-slate-400">Active</p>
                  </div>
                  <div className="text-center p-2 bg-slate-50 dark:bg-slate-800 rounded-lg">
                    <p className="text-xl font-bold text-amber-600">{locationAssets.filter(a => a.status === 'maintenance').length}</p>
                    <p className="text-xs text-slate-400">Maintenance</p>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5">
                    <span className="flex items-center gap-1"><Package className="w-3 h-3" /> Asset Density</span>
                    <span className="font-semibold">{Math.round((loc.assetCount / maxAssets) * 100)}%</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2">
                    <div
                      className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all"
                      style={{ width: `${Math.round((loc.assetCount / maxAssets) * 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}

          {filtered.length === 0 && (
            <div className="text-center py-16 text-slate-400 dark:text-slate-500">
              <MapPin className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p>No locations found</p>
            </div>
          )}
        </div>

        {/* Map Placeholder */}
        <div className="space-y-4">
          <div className="glass-card p-5 rounded-xl">
            <div className="flex items-center gap-2 mb-4">
              <Map className="w-4 h-4 text-slate-500" />
              <h3 className="font-semibold text-slate-800 dark:text-white text-sm">Facility Map</h3>
            </div>
            <div className="relative bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700 rounded-xl overflow-hidden" style={{ height: 320 }}>
              {/* Grid lines */}
              <div className="absolute inset-0 opacity-20" style={{
                backgroundImage: 'linear-gradient(#94a3b8 1px, transparent 1px), linear-gradient(90deg, #94a3b8 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }} />
              {/* Building outline */}
              <div className="absolute inset-4 border-2 border-dashed border-slate-400 dark:border-slate-500 rounded-lg opacity-40" />

              {/* Location pins */}
              {MAP_POSITIONS.map(pos => {
                const loc = locations.find(l => l.id === pos.id);
                if (!loc) return null;
                const typeConf = TYPE_CONFIG[loc.type] || TYPE_CONFIG['Office'];
                return (
                  <div
                    key={pos.id}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10"
                    style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                    onMouseEnter={() => setHoveredPin(pos.id)}
                    onMouseLeave={() => setHoveredPin(null)}
                  >
                    <div className="w-8 h-8 rounded-full bg-white dark:bg-slate-700 shadow-lg border-2 border-blue-500 flex items-center justify-center text-xs font-bold text-blue-600 dark:text-blue-400 transition-transform hover:scale-110">
                      {pos.label}
                    </div>
                    {hoveredPin === pos.id && (
                      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 bg-white dark:bg-slate-800 shadow-xl rounded-lg p-2.5 z-20 min-w-[140px] text-xs border border-slate-200 dark:border-slate-600">
                        <p className="font-semibold text-slate-800 dark:text-white">{loc.name}</p>
                        <p className="text-slate-500">{loc.assetCount} assets</p>
                        <span className={`text-xs px-1.5 py-0.5 rounded-full ${typeConf.color}`}>{loc.type}</span>
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="absolute bottom-3 right-3 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-lg px-2 py-1 text-xs text-slate-500">
                Facility Floor Plan
              </div>
            </div>

            {/* Legend */}
            <div className="mt-3 grid grid-cols-2 gap-1.5">
              {LOCATION_TYPES.slice(0, 4).map(t => {
                const conf = TYPE_CONFIG[t];
                return (
                  <div key={t} className="flex items-center gap-1.5 text-xs">
                    <span className={`w-2 h-2 rounded-full ${conf.color.split(' ')[0]}`} />
                    <span className="text-slate-500 dark:text-slate-400">{t}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Stats */}
          <div className="glass-card p-5 rounded-xl">
            <h3 className="font-semibold text-slate-800 dark:text-white text-sm mb-3 flex items-center gap-2">
              <LayoutGrid className="w-4 h-4" /> Summary
            </h3>
            <div className="space-y-2">
              {locations.map(loc => (
                <div key={loc.id} className="flex items-center justify-between text-sm">
                  <span className="text-slate-600 dark:text-slate-300 truncate max-w-[160px]">{loc.name}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-16 bg-slate-100 dark:bg-slate-700 rounded-full h-1.5">
                      <div className="h-1.5 rounded-full bg-blue-500" style={{ width: `${Math.round((loc.assetCount / maxAssets) * 100)}%` }} />
                    </div>
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 w-6 text-right">{loc.assetCount}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{editLocation ? 'Edit Location' : 'Add New Location'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div>
              <Label className="text-sm font-medium">Location Name</Label>
              <Input
                className="mt-1.5"
                placeholder="e.g. Building A - Floor 2"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div>
              <Label className="text-sm font-medium">Building</Label>
              <Input
                className="mt-1.5"
                placeholder="e.g. Building A"
                value={form.building}
                onChange={e => setForm({ ...form, building: e.target.value })}
              />
            </div>
            <div>
              <Label className="text-sm font-medium">Type</Label>
              <Select value={form.type} onValueChange={v => setForm({ ...form, type: v })}>
                <SelectTrigger className="mt-1.5">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {LOCATION_TYPES.map(t => (
                    <SelectItem key={t} value={t}>{t}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-sm font-medium">Asset Capacity</Label>
              <Input
                className="mt-1.5"
                type="number"
                placeholder="100"
                value={form.capacity}
                onChange={e => setForm({ ...form, capacity: Number(e.target.value) })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button
              className="gradient-brand text-white"
              onClick={handleSave}
              disabled={!form.name.trim() || !form.building.trim()}
            >
              {editLocation ? 'Save Changes' : 'Add Location'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
