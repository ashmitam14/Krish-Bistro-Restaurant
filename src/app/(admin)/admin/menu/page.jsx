'use client';

import { useState, useMemo } from 'react';
import { UtensilsCrossed, Plus, Search, X, Toggle, Edit2, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import AdminShell from '../../../../components/admin/AdminShell.jsx';
import StatCard from '../../../../components/admin/StatCard.jsx';
import StatusBadge from '../../../../components/admin/StatusBadge.jsx';
import EmptyState from '../../../../components/admin/EmptyState.jsx';
import { useAdminStore } from '../../../../store/adminStore.jsx';

const CATEGORIES = ['All', 'STARTERS', 'MAIN COURSE', 'RICE & BIRYANI', 'PASTA & NOODLES', 'BEVERAGES', 'DESSERTS'];

const EMPTY_FORM = { name: '', description: '', category: 'STARTERS', price: '', image: '', isVeg: true, isChefSpecial: false };

function MenuItemModal({ item, onClose, onSave }) {
  const [form, setForm] = useState(item ? { ...item } : { ...EMPTY_FORM });
  const isEdit = !!item;

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name || !form.price) return;
    onSave({ ...form, price: Number(form.price) });
    onClose();
  }

  const F = ({ label, name, type = 'text', placeholder = '' }) => (
    <div>
      <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#2D1810', marginBottom: 5 }}>{label}</label>
      <input type={type} value={form[name] || ''} onChange={e => setForm(p => ({ ...p, [name]: e.target.value }))} placeholder={placeholder}
        style={{ width: '100%', padding: '9px 12px', borderRadius: 10, border: '1.5px solid rgba(74,4,4,0.12)', background: '#FDFBF7', fontSize: 13, color: '#2D1810', outline: 'none', boxSizing: 'border-box' }} />
    </div>
  );

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 60, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(2px)' }} onClick={onClose} />
      <div style={{ position: 'relative', width: '100%', maxWidth: 500, background: '#FDFBF7', borderRadius: 24, overflow: 'hidden', boxShadow: '0 30px 80px rgba(74,4,4,0.2)', maxHeight: '90vh', overflowY: 'auto' }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid rgba(74,4,4,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ margin: 0, fontFamily: 'var(--font-playfair-display, Georgia, serif)', fontSize: 20, color: '#2D1810' }}>{isEdit ? 'Edit Menu Item' : 'Add Menu Item'}</h3>
          <button onClick={onClose} style={{ background: '#fff', border: 'none', cursor: 'pointer', width: 36, height: 36, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4A0404', boxShadow: '0 2px 8px rgba(74,4,4,0.1)' }}>
            <X style={{ width: 18, height: 18 }} />
          </button>
        </div>
        <form onSubmit={handleSubmit} style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <F label="Dish Name *"   name="name"        placeholder="e.g. Truffle Risotto" />
          <div>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#2D1810', marginBottom: 5 }}>Description</label>
            <textarea value={form.description || ''} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} rows={3} placeholder="Describe the dish…"
              style={{ width: '100%', padding: '9px 12px', borderRadius: 10, border: '1.5px solid rgba(74,4,4,0.12)', background: '#FDFBF7', fontSize: 13, color: '#2D1810', outline: 'none', resize: 'vertical', boxSizing: 'border-box' }} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#2D1810', marginBottom: 5 }}>Category *</label>
              <select value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}
                style={{ width: '100%', padding: '9px 12px', borderRadius: 10, border: '1.5px solid rgba(74,4,4,0.12)', background: '#FDFBF7', fontSize: 13, color: '#2D1810', outline: 'none' }}>
                {CATEGORIES.filter(c => c !== 'All').map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <F label="Price (₹) *" name="price" type="number" placeholder="300" />
          </div>
          <F label="Image URL"   name="image" placeholder="https://…" />
          <div style={{ display: 'flex', gap: 20 }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, cursor: 'pointer', color: '#2D1810' }}>
              <input type="checkbox" checked={form.isVeg} onChange={e => setForm(p => ({ ...p, isVeg: e.target.checked }))} style={{ accentColor: '#27ae60', width: 15, height: 15 }} />
              Vegetarian
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, cursor: 'pointer', color: '#2D1810' }}>
              <input type="checkbox" checked={form.isChefSpecial} onChange={e => setForm(p => ({ ...p, isChefSpecial: e.target.checked }))} style={{ accentColor: '#4A0404', width: 15, height: 15 }} />
              Chef Special
            </label>
          </div>
          <button type="submit" style={{ padding: '12px', borderRadius: 12, border: 'none', cursor: 'pointer', background: '#4A0404', color: '#fff', fontSize: 14, fontWeight: 700, marginTop: 4 }}>
            {isEdit ? 'Save Changes' : 'Add Item'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function MenuPage() {
  const { menuItemsStore, toggleMenuAvailability, addMenuItem, updateMenuItem, deleteMenuItem } = useAdminStore();
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [modalItem, setModalItem] = useState(undefined); // undefined=closed, null=add, item=edit
  const [confirmDelete, setConfirmDelete] = useState(null);

  const filtered = useMemo(() => {
    return menuItemsStore.filter(m => {
      const matchCat = catFilter === 'All' || m.category === catFilter;
      const q = search.toLowerCase();
      const matchSearch = !q || m.name?.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [menuItemsStore, search, catFilter]);

  function handleSave(form) {
    if (form.id) {
      updateMenuItem(form.id, form);
      toast.success('Menu item updated.');
    } else {
      addMenuItem(form);
      toast.success('Menu item added.');
    }
  }

  function handleDelete(id) {
    deleteMenuItem(id);
    setConfirmDelete(null);
    toast.success('Menu item deleted.');
  }

  return (
    <AdminShell title="Menu" breadcrumb="Menu Management">
      <p style={{ margin: '0 0 24px', color: 'rgba(74,4,4,0.5)', fontSize: 14 }}>Manage your restaurant&apos;s menu items and availability.</p>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 14, marginBottom: 24 }}>
        <StatCard icon={UtensilsCrossed} label="Total Items"     value={menuItemsStore.length}                                    color="#4A0404"  bgColor="rgba(74,4,4,0.06)" />
        <StatCard icon={UtensilsCrossed} label="Available"       value={menuItemsStore.filter(m => m.available).length}           color="#27ae60"  bgColor="rgba(39,174,96,0.08)" />
        <StatCard icon={UtensilsCrossed} label="Unavailable"     value={menuItemsStore.filter(m => !m.available).length}          color="#e74c3c"  bgColor="rgba(231,76,60,0.08)" />
        <StatCard icon={UtensilsCrossed} label="Chef Specials"   value={menuItemsStore.filter(m => m.isChefSpecial).length}       color="#836A3A"  bgColor="rgba(212,175,55,0.1)" />
      </div>

      {/* Filters + Add */}
      <div style={{ background: '#fff', borderRadius: 16, border: '1px solid rgba(74,4,4,0.08)', padding: '14px 20px', marginBottom: 20, display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: '1 1 200px' }}>
          <Search style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', width: 16, height: 16, color: 'rgba(74,4,4,0.35)' }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search dish name…"
            style={{ width: '100%', padding: '9px 12px 9px 36px', borderRadius: 10, border: '1.5px solid rgba(74,4,4,0.12)', background: '#FDFBF7', fontSize: 13, color: '#2D1810', outline: 'none', boxSizing: 'border-box' }} />
        </div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', flex: 1 }}>
          {CATEGORIES.slice(0, 5).map(c => (
            <button key={c} onClick={() => setCatFilter(c)} style={{ padding: '6px 12px', borderRadius: 99, border: 'none', cursor: 'pointer', fontSize: 11, fontWeight: 600, background: catFilter === c ? '#4A0404' : 'rgba(74,4,4,0.06)', color: catFilter === c ? '#fff' : 'rgba(74,4,4,0.6)' }}>
              {c}
            </button>
          ))}
        </div>
        <button onClick={() => setModalItem(null)} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '9px 18px', borderRadius: 12, border: 'none', cursor: 'pointer', background: '#4A0404', color: '#fff', fontSize: 13, fontWeight: 700, whiteSpace: 'nowrap' }}>
          <Plus style={{ width: 16, height: 16 }} /> Add Item
        </button>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div style={{ background: '#fff', borderRadius: 20, border: '1px solid rgba(74,4,4,0.08)' }}>
          <EmptyState icon={UtensilsCrossed} title="No items found" description="Add a new menu item or adjust your filters." />
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
          {filtered.map(m => (
            <div key={m.id} style={{ background: '#fff', borderRadius: 20, border: '1px solid rgba(74,4,4,0.08)', overflow: 'hidden', boxShadow: '0 4px 24px rgba(74,4,4,0.05)', transition: 'transform 0.2s', opacity: m.available ? 1 : 0.65 }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              {/* Image */}
              <div style={{ height: 140, background: 'rgba(74,4,4,0.04)', overflow: 'hidden', position: 'relative' }}>
                {m.image && !m.image.endsWith('.svg') ? (
                  <img src={m.image} alt={m.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <UtensilsCrossed style={{ width: 32, height: 32, color: 'rgba(74,4,4,0.2)' }} />
                  </div>
                )}
                {m.isChefSpecial && (
                  <span style={{ position: 'absolute', top: 10, left: 10, background: 'rgba(74,4,4,0.85)', color: '#fff', fontSize: 9, fontWeight: 700, padding: '3px 8px', borderRadius: 99, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Chef Special</span>
                )}
                <span style={{ position: 'absolute', top: 10, right: 10, background: m.isVeg ? 'rgba(39,174,96,0.9)' : 'rgba(231,76,60,0.9)', color: '#fff', fontSize: 9, fontWeight: 700, padding: '3px 8px', borderRadius: 99 }}>{m.isVeg ? 'VEG' : 'NON-VEG'}</span>
              </div>
              {/* Content */}
              <div style={{ padding: '14px 16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, marginBottom: 6 }}>
                  <h4 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: '#2D1810', fontFamily: 'var(--font-playfair-display, Georgia, serif)', lineHeight: 1.3 }}>{m.name}</h4>
                  <span style={{ fontWeight: 800, fontSize: 15, color: '#4A0404', whiteSpace: 'nowrap' }}>₹{m.price}</span>
                </div>
                <p style={{ margin: '0 0 10px', fontSize: 12, color: 'rgba(74,4,4,0.55)', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{m.description}</p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                  <StatusBadge status={m.available ? 'Available' : 'Unavailable'} small />
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button onClick={() => toggleMenuAvailability(m.id)} style={{ padding: '5px 10px', borderRadius: 8, border: 'none', cursor: 'pointer', background: 'rgba(74,4,4,0.06)', color: '#4A0404', fontSize: 11, fontWeight: 600 }}>
                      {m.available ? 'Disable' : 'Enable'}
                    </button>
                    <button onClick={() => setModalItem(m)} style={{ padding: '5px 8px', borderRadius: 8, border: 'none', cursor: 'pointer', background: 'rgba(52,152,219,0.1)', color: '#2980b9' }}>
                      <Edit2 style={{ width: 13, height: 13 }} />
                    </button>
                    <button onClick={() => setConfirmDelete(m)} style={{ padding: '5px 8px', borderRadius: 8, border: 'none', cursor: 'pointer', background: 'rgba(231,76,60,0.1)', color: '#e74c3c' }}>
                      <Trash2 style={{ width: 13, height: 13 }} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add/Edit modal */}
      {modalItem !== undefined && (
        <MenuItemModal item={modalItem} onClose={() => setModalItem(undefined)} onSave={handleSave} />
      )}

      {/* Confirm delete */}
      {confirmDelete && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 60, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(2px)' }} onClick={() => setConfirmDelete(null)} />
          <div style={{ position: 'relative', background: '#FDFBF7', borderRadius: 20, padding: 28, maxWidth: 380, width: '100%', boxShadow: '0 24px 64px rgba(74,4,4,0.2)', textAlign: 'center' }}>
            <Trash2 style={{ width: 36, height: 36, color: '#e74c3c', margin: '0 auto 12px' }} />
            <h3 style={{ margin: '0 0 8px', fontFamily: 'var(--font-playfair-display, Georgia, serif)', fontSize: 18, color: '#2D1810' }}>Delete "{confirmDelete.name}"?</h3>
            <p style={{ margin: '0 0 20px', fontSize: 13, color: 'rgba(74,4,4,0.55)' }}>This action cannot be undone.</p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
              <button onClick={() => setConfirmDelete(null)} style={{ padding: '10px 22px', borderRadius: 10, border: 'none', cursor: 'pointer', background: 'rgba(74,4,4,0.06)', color: '#4A0404', fontWeight: 600 }}>Cancel</button>
              <button onClick={() => handleDelete(confirmDelete.id)} style={{ padding: '10px 22px', borderRadius: 10, border: 'none', cursor: 'pointer', background: '#e74c3c', color: '#fff', fontWeight: 700 }}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  );
}

