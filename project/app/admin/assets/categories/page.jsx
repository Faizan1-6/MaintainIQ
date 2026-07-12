'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/shared/DashboardLayout';
import { MOCK_CATEGORIES, MOCK_ASSETS, MOCK_ISSUES } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Cog, Zap, Wrench, Truck, Monitor, Shield, Wind, Building2,
  Plus, Edit2, Trash2, Tag, X,
} from 'lucide-react';

const ICON_MAP = {
  Cog, Zap, Wrench, Truck, Monitor, Shield, Wind, Building2,
};

const PRESET_COLORS = [
  '#3B82F6', '#F59E0B', '#8B5CF6', '#10B981',
  '#6366F1', '#EF4444', '#06B6D4', '#84CC16',
  '#F97316', '#EC4899', '#14B8A6', '#A855F7',
];

export default function CategoriesPage() {
  const [categories, setCategories] = useState(MOCK_CATEGORIES);
  const [selected, setSelected] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ name: '', icon: 'Cog', color: '#3B82F6' });
  const [confirmDelete, setConfirmDelete] = useState(null);

  const totalAssets = categories.reduce((sum, c) => sum + c.assetCount, 0);

  const selectedCategory = selected ? categories.find(c => c.id === selected) : null;
  const selectedAssets = selectedCategory
    ? MOCK_ASSETS.filter(a => a.category === selectedCategory.name)
    : [];
  const selectedIssues = selectedCategory
    ? MOCK_ISSUES.filter(i => {
        const asset = MOCK_ASSETS.find(a => a.id === i.assetId);
        return asset && asset.category === selectedCategory.name;
      })
    : [];

  function startEdit(cat) {
    setEditingId(cat.id);
    setForm({ name: cat.name, icon: cat.icon, color: cat.color });
    setShowAddForm(false);
    setSelected(null);
  }

  function saveEdit() {
    setCategories(categories.map(c =>
      c.id === editingId ? { ...c, ...form } : c
    ));
    setEditingId(null);
  }

  function addCategory() {
    if (!form.name.trim()) return;
    const newCat = {
      id: `CAT-${String(categories.length + 1).padStart(3, '0')}`,
      ...form,
      assetCount: 0,
    };
    setCategories([...categories, newCat]);
    setShowAddForm(false);
    setForm({ name: '', icon: 'Cog', color: '#3B82F6' });
  }

  function deleteCategory(id) {
    setCategories(categories.filter(c => c.id !== id));
    if (selected === id) setSelected(null);
    setConfirmDelete(null);
  }

  return (
    <DashboardLayout title="Asset Categories" role="admin">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Asset Categories</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">
            {categories.length} categories · {totalAssets.toLocaleString()} total assets
          </p>
        </div>
        <Button
          className="gradient-brand text-white shadow-brand gap-2"
          onClick={() => { setShowAddForm(true); setEditingId(null); setForm({ name: '', icon: 'Cog', color: '#3B82F6' }); }}
        >
          <Plus className="w-4 h-4" /> Add Category
        </Button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Categories Grid */}
        <div className="xl:col-span-2 space-y-4">
          {/* Inline Add Form */}
          {showAddForm && (
            <div className="glass-card p-5 rounded-xl border-2 border-blue-200 dark:border-blue-800">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-slate-800 dark:text-white text-sm">New Category</h3>
                <button onClick={() => setShowAddForm(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label className="text-xs font-medium mb-1.5 block">Category Name</Label>
                  <Input
                    placeholder="e.g. Robotics"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div>
                  <Label className="text-xs font-medium mb-1.5 block">Icon</Label>
                  <div className="flex gap-2 flex-wrap">
                    {Object.keys(ICON_MAP).map(iconName => {
                      const Icon = ICON_MAP[iconName];
                      return (
                        <button
                          key={iconName}
                          onClick={() => setForm({ ...form, icon: iconName })}
                          className={`p-2 rounded-lg border-2 transition-all ${
                            form.icon === iconName
                              ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30'
                              : 'border-transparent bg-slate-100 dark:bg-slate-700 hover:border-slate-300'
                          }`}
                        >
                          <Icon className="w-4 h-4 text-slate-600 dark:text-slate-300" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
              <div className="mt-3">
                <Label className="text-xs font-medium mb-1.5 block">Color</Label>
                <div className="flex gap-2 flex-wrap">
                  {PRESET_COLORS.map(color => (
                    <button
                      key={color}
                      onClick={() => setForm({ ...form, color })}
                      className={`w-7 h-7 rounded-full border-2 transition-all ${form.color === color ? 'border-slate-700 scale-110' : 'border-transparent hover:scale-105'}`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <Button className="gradient-brand text-white text-sm" onClick={addCategory} disabled={!form.name.trim()}>
                  Add Category
                </Button>
                <Button variant="outline" className="text-sm" onClick={() => setShowAddForm(false)}>Cancel</Button>
              </div>
            </div>
          )}

          {/* Category Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {categories.map(cat => {
              const Icon = ICON_MAP[cat.icon] || Cog;
              const pct = totalAssets > 0 ? Math.round((cat.assetCount / totalAssets) * 100) : 0;

              if (editingId === cat.id) {
                return (
                  <div key={cat.id} className="glass-card p-4 rounded-xl border-2 border-amber-300 dark:border-amber-600">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-semibold text-amber-600">Editing</span>
                      <button onClick={() => setEditingId(null)} className="text-slate-400 hover:text-slate-600"><X className="w-3.5 h-3.5" /></button>
                    </div>
                    <Input
                      className="mb-2 text-sm"
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                    />
                    <div className="flex gap-1 flex-wrap mb-2">
                      {Object.keys(ICON_MAP).map(iconName => {
                        const I = ICON_MAP[iconName];
                        return (
                          <button
                            key={iconName}
                            onClick={() => setForm({ ...form, icon: iconName })}
                            className={`p-1.5 rounded border ${form.icon === iconName ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30' : 'border-transparent bg-slate-100 dark:bg-slate-700'}`}
                          >
                            <I className="w-3 h-3" />
                          </button>
                        );
                      })}
                    </div>
                    <div className="flex gap-1 flex-wrap mb-3">
                      {PRESET_COLORS.map(color => (
                        <button
                          key={color}
                          onClick={() => setForm({ ...form, color })}
                          className={`w-5 h-5 rounded-full border-2 ${form.color === color ? 'border-slate-700' : 'border-transparent'}`}
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" className="gradient-brand text-white text-xs" onClick={saveEdit}>Save</Button>
                      <Button size="sm" variant="outline" className="text-xs" onClick={() => setEditingId(null)}>Cancel</Button>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={cat.id}
                  className={`glass-card p-4 rounded-xl card-hover cursor-pointer transition-all ${selected === cat.id ? 'ring-2 ring-blue-500' : ''}`}
                  onClick={() => setSelected(selected === cat.id ? null : cat.id)}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: cat.color + '20' }}>
                        <Icon className="w-5 h-5" style={{ color: cat.color }} />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: cat.color }} />
                          <span className="font-semibold text-slate-800 dark:text-white text-sm">{cat.name}</span>
                        </div>
                        <span className="text-xs text-slate-400">{cat.id}</span>
                      </div>
                    </div>
                    <div className="flex gap-1" onClick={e => e.stopPropagation()}>
                      <button onClick={() => startEdit(cat)} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 hover:text-blue-600 transition-colors">
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button onClick={() => setConfirmDelete(cat.id)} className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-400 hover:text-red-500 transition-colors">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-2xl font-bold text-slate-900 dark:text-white">{cat.assetCount}</span>
                    <span className="text-xs text-slate-400">assets</span>
                  </div>

                  <div className="mt-2 flex items-center gap-2">
                    <div className="flex-1 bg-slate-100 dark:bg-slate-700 rounded-full h-1.5">
                      <div
                        className="h-1.5 rounded-full transition-all"
                        style={{ width: `${pct}%`, backgroundColor: cat.color }}
                      />
                    </div>
                    <span className="text-xs font-medium text-slate-500">{pct}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Category Details Panel */}
        <div className="space-y-4">
          {selectedCategory ? (
            <div className="glass-card p-5 rounded-xl">
              {(() => {
                const Icon = ICON_MAP[selectedCategory.icon] || Cog;
                const pct = totalAssets > 0 ? Math.round((selectedCategory.assetCount / totalAssets) * 100) : 0;
                return (
                  <>
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: selectedCategory.color + '20' }}>
                        <Icon className="w-6 h-6" style={{ color: selectedCategory.color }} />
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 dark:text-white">{selectedCategory.name}</h3>
                        <span className="text-xs text-slate-400">{selectedCategory.id}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-3 text-center">
                        <p className="text-2xl font-bold text-slate-900 dark:text-white">{selectedCategory.assetCount}</p>
                        <p className="text-xs text-slate-400 mt-0.5">Total Assets</p>
                      </div>
                      <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-3 text-center">
                        <p className="text-2xl font-bold text-blue-600">{pct}%</p>
                        <p className="text-xs text-slate-400 mt-0.5">of Fleet</p>
                      </div>
                      <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-3 text-center">
                        <p className="text-2xl font-bold text-emerald-600">{selectedAssets.filter(a => a.status === 'active').length}</p>
                        <p className="text-xs text-slate-400 mt-0.5">Active</p>
                      </div>
                      <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-3 text-center">
                        <p className="text-2xl font-bold text-amber-600">{selectedIssues.filter(i => i.status !== 'resolved').length}</p>
                        <p className="text-xs text-slate-400 mt-0.5">Open Issues</p>
                      </div>
                    </div>

                    {selectedAssets.length > 0 && (
                      <div>
                        <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-2">Assets in Category</h4>
                        <div className="space-y-2">
                          {selectedAssets.map(asset => (
                            <div key={asset.id} className="flex items-center justify-between py-1.5 px-2 bg-slate-50 dark:bg-slate-800 rounded-lg">
                              <div>
                                <p className="text-xs font-medium text-slate-700 dark:text-slate-200">{asset.name}</p>
                                <p className="text-xs text-slate-400">{asset.location}</p>
                              </div>
                              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                                asset.status === 'active' ? 'bg-emerald-100 text-emerald-700' :
                                asset.status === 'maintenance' ? 'bg-amber-100 text-amber-700' :
                                asset.status === 'critical' ? 'bg-red-100 text-red-700' :
                                'bg-slate-100 text-slate-600'
                              }`}>
                                {asset.status}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {selectedAssets.length === 0 && (
                      <p className="text-center text-sm text-slate-400 py-4">No assets in the MOCK data for this category.</p>
                    )}
                  </>
                );
              })()}
            </div>
          ) : (
            <div className="glass-card p-5 rounded-xl">
              <div className="text-center py-8">
                <Tag className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
                <p className="text-sm font-medium text-slate-600 dark:text-slate-300">Select a category</p>
                <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Click any card to view details and stats</p>
              </div>
              <div className="mt-2 space-y-3">
                <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Distribution</h4>
                {categories.map(cat => {
                  const Icon = ICON_MAP[cat.icon] || Cog;
                  const pct = totalAssets > 0 ? Math.round((cat.assetCount / totalAssets) * 100) : 0;
                  return (
                    <div key={cat.id} className="flex items-center gap-2">
                      <Icon className="w-3.5 h-3.5 flex-shrink-0" style={{ color: cat.color }} />
                      <span className="text-xs text-slate-600 dark:text-slate-300 w-24 truncate">{cat.name}</span>
                      <div className="flex-1 bg-slate-100 dark:bg-slate-700 rounded-full h-1.5">
                        <div className="h-1.5 rounded-full" style={{ width: `${pct}%`, backgroundColor: cat.color }} />
                      </div>
                      <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 w-8 text-right">{cat.assetCount}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Confirm Delete */}
      {confirmDelete && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl p-6 max-w-sm w-full mx-4">
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Trash2 className="w-6 h-6 text-red-600" />
            </div>
            <h3 className="text-center font-bold text-slate-900 dark:text-white mb-2">Delete Category?</h3>
            <p className="text-center text-sm text-slate-500 dark:text-slate-400 mb-6">
              This will remove the category. Existing assets will not be deleted.
            </p>
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => setConfirmDelete(null)}>Cancel</Button>
              <Button className="flex-1 bg-red-600 hover:bg-red-700 text-white" onClick={() => deleteCategory(confirmDelete)}>Delete</Button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
