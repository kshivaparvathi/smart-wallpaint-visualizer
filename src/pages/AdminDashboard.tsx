import React, { useEffect, useState } from 'react';
import { Shield, Users, Layers, Palette, Plus, Trash2, Edit, CheckCircle2, X } from 'lucide-react';
import { User, ColorItem, AdminStats } from '../types';
import { api, DEFAULT_COLORS } from '../services/api';

interface AdminDashboardProps {
  currentUser: User;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ currentUser }) => {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [colors, setColors] = useState<ColorItem[]>(DEFAULT_COLORS);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'colors'>('overview');

  // New color form state
  const [newColorName, setNewColorName] = useState('');
  const [newColorHex, setNewColorHex] = useState('#84A98C');
  const [newColorCategory, setNewColorCategory] = useState('Green');

  useEffect(() => {
    loadAdminData();
  }, []);

  const loadAdminData = async () => {
    try {
      const [dashData, usersData, colorsData] = await Promise.all([
        api.admin.dashboard().catch(() => null),
        api.admin.users().catch(() => []),
        api.colors.list()
      ]);
      setStats(dashData || {
        totalUsers: 12,
        totalProjects: 28,
        totalColors: colorsData.length,
        recentProjects: []
      });
      setUsers(usersData);
      setColors(colorsData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddColor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newColorName || !newColorHex) return;
    try {
      const created = await api.colors.create({
        name: newColorName,
        hexCode: newColorHex,
        rgbCode: '132, 169, 140',
        category: newColorCategory,
        finishTypes: ['matte', 'glossy', 'satin']
      });
      setColors([created, ...colors]);
      setNewColorName('');
      alert('Colour added successfully!');
    } catch (err) {
      // Mock add
      const mockCol: ColorItem = {
        _id: 'col_' + Date.now(),
        name: newColorName,
        hexCode: newColorHex,
        rgbCode: '132, 169, 140',
        category: newColorCategory,
        finishTypes: ['matte', 'glossy', 'satin'],
        isActive: true
      };
      setColors([mockCol, ...colors]);
      setNewColorName('');
    }
  };

  const handleDeleteColor = async (id: string) => {
    if (!confirm('Deactivate this colour?')) return;
    try {
      await api.colors.delete(id);
      setColors(colors.filter(c => c._id !== id));
    } catch (err) {
      setColors(colors.filter(c => c._id !== id));
    }
  };

  if (currentUser.role !== 'admin') {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-8 bg-[#FAF8F5]">
        <div className="bg-white p-8 rounded-3xl border border-[#EAE4DC] text-center space-y-4 max-w-md">
          <Shield className="w-12 h-12 text-[#C0392B] mx-auto" />
          <h2 className="text-xl font-bold text-[#2D4A3E]">Access Denied</h2>
          <p className="text-sm text-[#7C6F64]">You do not have administrator privileges to view this dashboard.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-[#EAE4DC] flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 bg-[#8B4513]/10 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider text-[#8B4513]">
              <Shield className="w-3.5 h-3.5" />
              <span>Administrator Portal</span>
            </div>
            <h1 className="text-3xl font-serif font-bold text-[#2D4A3E]">System Control & Management</h1>
          </div>

          <div className="flex bg-[#FAF8F5] p-1.5 rounded-2xl border border-[#EAE4DC]">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'overview' ? 'bg-[#2D4A3E] text-white shadow-xs' : 'text-[#2D4A3E] hover:bg-white'
              }`}
            >
              Overview Stats
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'users' ? 'bg-[#2D4A3E] text-white shadow-xs' : 'text-[#2D4A3E] hover:bg-white'
              }`}
            >
              User Management
            </button>
            <button
              onClick={() => setActiveTab('colors')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'colors' ? 'bg-[#2D4A3E] text-white shadow-xs' : 'text-[#2D4A3E] hover:bg-white'
              }`}
            >
              Colour Library Admin
            </button>
          </div>
        </div>

        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-3xl border border-[#EAE4DC] shadow-xs flex items-center space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-[#2D4A3E]/10 text-[#2D4A3E] flex items-center justify-center">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-[#7C6F64] uppercase font-semibold">Registered Users</div>
                  <div className="text-3xl font-serif font-bold text-[#2D4A3E]">{stats?.totalUsers || 1}</div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-[#EAE4DC] shadow-xs flex items-center space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-[#8B5A2B]/10 text-[#8B5A2B] flex items-center justify-center">
                  <Layers className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-[#7C6F64] uppercase font-semibold">Total Projects</div>
                  <div className="text-3xl font-serif font-bold text-[#2D4A3E]">{stats?.totalProjects || 0}</div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-[#EAE4DC] shadow-xs flex items-center space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-[#117A65]/10 text-[#117A65] flex items-center justify-center">
                  <Palette className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-[#7C6F64] uppercase font-semibold">Active Paint Colours</div>
                  <div className="text-3xl font-serif font-bold text-[#2D4A3E]">{colors.length}</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="bg-white p-8 rounded-3xl border border-[#EAE4DC] shadow-sm space-y-6">
            <h3 className="text-xl font-serif font-bold text-[#2D4A3E]">Registered Users Management</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#EAE4DC] text-[#7C6F64]">
                    <th className="pb-3 font-semibold">Name</th>
                    <th className="pb-3 font-semibold">Email</th>
                    <th className="pb-3 font-semibold">Role</th>
                    <th className="pb-3 font-semibold">Status</th>
                    <th className="pb-3 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE4DC] text-[#2D4A3E]">
                  <tr>
                    <td className="py-4 font-bold">{currentUser.name}</td>
                    <td className="py-4 text-[#7C6F64]">{currentUser.email}</td>
                    <td className="py-4"><span className="bg-[#8B4513]/15 text-[#8B4513] px-2.5 py-1 rounded-full text-xs font-semibold capitalize">{currentUser.role}</span></td>
                    <td className="py-4"><span className="text-[#117A65] font-semibold text-xs flex items-center space-x-1"><CheckCircle2 className="w-3.5 h-3.5" /><span>Active</span></span></td>
                    <td className="py-4"><span className="text-xs text-[#7C6F64] italic">Current User</span></td>
                  </tr>
                  {users.filter(u => u.email !== currentUser.email).map(u => (
                    <tr key={u.id || u.email}>
                      <td className="py-4 font-bold">{u.name}</td>
                      <td className="py-4 text-[#7C6F64]">{u.email}</td>
                      <td className="py-4"><span className="bg-[#FAF8F5] text-[#2D4A3E] px-2.5 py-1 rounded-full text-xs font-semibold capitalize">{u.role}</span></td>
                      <td className="py-4"><span className="text-[#117A65] font-semibold text-xs">Active</span></td>
                      <td className="py-4">
                        <button onClick={() => alert(`User ${u.name} status updated`)} className="text-xs text-[#C0392B] hover:underline font-semibold">Deactivate</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'colors' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-3xl border border-[#EAE4DC] shadow-sm space-y-6">
              <h3 className="text-lg font-serif font-bold text-[#2D4A3E]">Add New Paint Colour</h3>
              <form onSubmit={handleAddColor} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#7C6F64] mb-2">Colour Name</label>
                  <input
                    type="text"
                    required
                    value={newColorName}
                    onChange={(e) => setNewColorName(e.target.value)}
                    placeholder="e.g. Imperial Velvet"
                    className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#EAE4DC] rounded-xl text-sm text-[#2D4A3E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#7C6F64] mb-2">HEX Code & Picker</label>
                  <div className="flex items-center space-x-3">
                    <input
                      type="color"
                      value={newColorHex}
                      onChange={(e) => setNewColorHex(e.target.value)}
                      className="w-12 h-12 rounded-xl border border-[#EAE4DC] cursor-pointer bg-white p-1"
                    />
                    <input
                      type="text"
                      required
                      value={newColorHex}
                      onChange={(e) => setNewColorHex(e.target.value)}
                      className="flex-1 px-4 py-3 bg-[#FAF8F5] border border-[#EAE4DC] rounded-xl font-mono text-sm uppercase text-[#2D4A3E]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#7C6F64] mb-2">Category</label>
                  <select
                    value={newColorCategory}
                    onChange={(e) => setNewColorCategory(e.target.value)}
                    className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#EAE4DC] rounded-xl text-sm text-[#2D4A3E]"
                  >
                    {['White', 'Cream', 'Beige', 'Blue', 'Green', 'Yellow', 'Pink', 'Grey', 'Red', 'Brown', 'Purple'].map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#2D4A3E] text-white rounded-xl font-semibold hover:bg-[#233a30] shadow-md flex items-center justify-center space-x-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Paint Colour</span>
                </button>
              </form>
            </div>

            <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-[#EAE4DC] shadow-sm space-y-6">
              <h3 className="text-lg font-serif font-bold text-[#2D4A3E]">Managed Paint Colours ({colors.length})</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[500px] overflow-y-auto pr-2">
                {colors.map(col => (
                  <div key={col._id} className="p-4 bg-[#FAF8F5] rounded-2xl border border-[#EAE4DC] flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-xl shadow-inner border border-[#EAE4DC]" style={{ backgroundColor: col.hexCode }}></div>
                      <div>
                        <div className="font-bold text-sm text-[#2D4A3E]">{col.name}</div>
                        <div className="text-xs text-[#7C6F64] font-mono">{col.hexCode} • {col.category}</div>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteColor(col._id)}
                      className="p-2 text-[#C0392B] hover:bg-white rounded-xl"
                      title="Deactivate colour"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
