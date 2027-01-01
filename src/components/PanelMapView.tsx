import { useState, useRef } from 'react';
import {
  Edit3,
  Check,
  Plus,
  Trash2,
  Eye,
  Upload,
  MapPin,
  Cpu,
  X,
} from 'lucide-react';
import type { Device, PanelHotspot, PanelMap } from '../types/gallery';
import { CATEGORY_MAP } from '../constants/taxonomy';
import { DefaultCabinetSvg } from './visuals/DefaultCabinetSvg';
import { MccCabinetSvg } from './visuals/MccCabinetSvg';
import { PlcSafetyCabinetSvg } from './visuals/PlcSafetyCabinetSvg';
import { PidWaterStationSvg } from './visuals/PidWaterStationSvg';
import { RobotPackagingCellSvg } from './visuals/RobotPackagingCellSvg';
import { IecSymbolSvg } from './visuals/IecSymbolSvg';
import { WiringDiagramSvg } from './visuals/WiringDiagramSvg';
import { uploadAsset } from '../services/storage';

interface PanelMapViewProps {
  panels: PanelMap[];
  devices: Device[];
  isLocalDev: boolean;
  onUpdatePanel: (panel: PanelMap) => void;
  onAddPanel: (panel: PanelMap) => void;
  onDeletePanel: (panelId: string) => void;
  onOpenDevice: (device: Device) => void;
  onNotify: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export function PanelMapView({
  panels,
  devices,
  isLocalDev,
  onUpdatePanel,
  onAddPanel,
  onDeletePanel,
  onOpenDevice,
  onNotify,
}: PanelMapViewProps) {
  const [activePanelId, setActivePanelId] = useState(panels[0]?.id || '');
  const [selectedHotspotId, setSelectedHotspotId] = useState<string>(
    panels[0]?.hotspots[0]?.id || '',
  );
  const [editMode, setEditMode] = useState(false);
  const [showNewPanelForm, setShowNewPanelForm] = useState(false);
  const [newPanelName, setNewPanelName] = useState('');
  const [newPanelDesc, setNewPanelDesc] = useState('');
  const [newPanelImg, setNewPanelImg] = useState<string | undefined>(undefined);
  const [uploading, setUploading] = useState(false);
  const [draftHotspot, setDraftHotspot] = useState<PanelHotspot | null>(null);
  const canvasRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const activePanel =
    panels.find((p) => p.id === activePanelId) || panels[0];
  const activeHotspot =
    activePanel?.hotspots.find((h) => h.id === selectedHotspotId) ||
    activePanel?.hotspots[0];
  const linkedDevice = activeHotspot
    ? devices.find((d) => d.id === activeHotspot.deviceId)
    : undefined;

  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!editMode || !activePanel || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = Number((((e.clientX - rect.left) / rect.width) * 100).toFixed(1));
    const y = Number((((e.clientY - rect.top) / rect.height) * 100).toFixed(1));

    const newHs: PanelHotspot = {
      id: `hs-${Date.now().toString(36)}`,
      label: `-TAG${activePanel.hotspots.length + 1}`,
      deviceId: devices[0]?.id || '',
      x: Math.max(2, Math.min(98, x)),
      y: Math.max(2, Math.min(98, y)),
      note: '',
    };
    setDraftHotspot(newHs);
    setSelectedHotspotId(newHs.id);
  };

  const handleSaveHotspot = (hs: PanelHotspot) => {
    if (!activePanel) return;
    const exists = activePanel.hotspots.some((item) => item.id === hs.id);
    const updatedHotspots = exists
      ? activePanel.hotspots.map((item) => (item.id === hs.id ? hs : item))
      : [...activePanel.hotspots, hs];
    onUpdatePanel({ ...activePanel, hotspots: updatedHotspots });
    setDraftHotspot(null);
    setSelectedHotspotId(hs.id);
    onNotify(`Đã lưu điểm hotspot ${hs.label}`);
  };

  const handleDeleteHotspot = (hsId: string) => {
    if (!activePanel) return;
    const updated = activePanel.hotspots.filter((h) => h.id !== hsId);
    onUpdatePanel({ ...activePanel, hotspots: updated });
    if (draftHotspot?.id === hsId) setDraftHotspot(null);
    setSelectedHotspotId(updated[0]?.id || '');
    onNotify('Đã xóa hotspot', 'info');
  };

  const handleUploadPanelImage = async (file: File) => {
    try {
      setUploading(true);
      const { path, warning } = await uploadAsset(file, isLocalDev);
      setNewPanelImg(path);
      if (warning) onNotify(warning, 'info');
      else onNotify('Đã tải ảnh sơ đồ tủ thành công');
    } catch (err) {
      onNotify(
        err instanceof Error ? err.message : 'Lỗi tải ảnh sơ đồ tủ',
        'error',
      );
    } finally {
      setUploading(false);
    }
  };

  const handleCreatePanel = () => {
    if (!newPanelName.trim()) {
      onNotify('Vui lòng nhập tên sơ đồ tủ điện', 'error');
      return;
    }
    const created: PanelMap = {
      id: `panel-${Date.now().toString(36)}`,
      name: newPanelName.trim(),
      description: newPanelDesc.trim() || 'Sơ đồ tủ điện tự thêm.',
      imageUrl: newPanelImg,
      hotspots: [],
    };
    onAddPanel(created);
    setActivePanelId(created.id);
    setSelectedHotspotId('');
    setNewPanelName('');
    setNewPanelDesc('');
    setNewPanelImg(undefined);
    setShowNewPanelForm(false);
    setEditMode(true);
    onNotify('Đã tạo sơ đồ tủ mới — bấm lên ảnh để đặt điểm hotspot!');
  };

  if (!activePanel) {
    return (
      <div
        className="rounded-xl p-12 text-center border"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
      >
        Chưa có sơ đồ tủ điện nào.
      </div>
    );
  }

  const editingTarget =
    draftHotspot && draftHotspot.id === selectedHotspotId
      ? draftHotspot
      : activeHotspot;

  return (
    <div className="space-y-4">
      {/* Top Toolbar */}
      <div
        className="rounded-xl p-4 border flex flex-col lg:flex-row lg:items-center justify-between gap-3"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
      >
        <div className="flex flex-wrap items-center gap-2.5 min-w-0">
          <select
            value={activePanel.id}
            onChange={(e) => {
              const id = e.target.value;
              setActivePanelId(id);
              const next = panels.find((p) => p.id === id);
              setSelectedHotspotId(next?.hotspots[0]?.id || '');
              setDraftHotspot(null);
            }}
            className="px-3 py-2 rounded-lg border text-sm font-semibold cursor-pointer max-w-full"
            style={{
              backgroundColor: 'var(--bg-inset)',
              borderColor: 'var(--border-strong)',
              color: 'var(--text-primary)',
            }}
          >
            {panels.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.hotspots.length} điểm)
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setShowNewPanelForm((v) => !v)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-medium cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            <Plus className="w-3.5 h-3.5" />
            Thêm sơ đồ tủ mới
          </button>

          {panels.length > 1 && (
            <button
              type="button"
              onClick={() => {
                onDeletePanel(activePanel.id);
                const next = panels.find((p) => p.id !== activePanel.id);
                setActivePanelId(next?.id || '');
                setSelectedHotspotId(next?.hotspots[0]?.id || '');
              }}
              className="p-2 rounded-lg border cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--accent-rose)',
              }}
              title="Xóa sơ đồ tủ hiện tại"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {editMode && (
            <span className="text-xs font-medium px-2.5 py-1 rounded-full" style={{ backgroundColor: 'var(--accent-amber-soft)', color: 'var(--accent-amber)' }}>
              Bấm lên sơ đồ để thêm điểm mới
            </span>
          )}
          <button
            type="button"
            onClick={() => {
              setEditMode((v) => !v);
              setDraftHotspot(null);
            }}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-semibold cursor-pointer transition-all"
            style={{
              backgroundColor: editMode ? 'var(--accent-amber)' : 'var(--bg-elevated)',
              borderColor: editMode ? 'var(--accent-amber)' : 'var(--border-strong)',
              color: editMode ? '#ffffff' : 'var(--text-primary)',
            }}
          >
            {editMode ? <Check className="w-4 h-4" /> : <Edit3 className="w-4 h-4" />}
            {editMode ? 'Xong sửa Hotspot' : 'Sửa Hotspot'}
          </button>
        </div>
      </div>

      {/* Add New Panel Form */}
      {showNewPanelForm && (
        <div
          className="rounded-xl p-4 border space-y-3"
          style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--accent-primary)' }}
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold">Tạo sơ đồ tủ điện / trạm máy mới</h3>
            <button
              type="button"
              onClick={() => setShowNewPanelForm(false)}
              className="cursor-pointer"
              style={{ color: 'var(--text-muted)' }}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              type="text"
              value={newPanelName}
              onChange={(e) => setNewPanelName(e.target.value)}
              placeholder="Tên tủ điện (VD: Tủ bơm nước Booster 2x15kW)"
              className="px-3 py-2 rounded-lg border text-sm"
              style={{
                backgroundColor: 'var(--bg-inset)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            />
            <input
              type="text"
              value={newPanelDesc}
              onChange={(e) => setNewPanelDesc(e.target.value)}
              placeholder="Mô tả ngắn..."
              className="px-3 py-2 rounded-lg border text-sm"
              style={{
                backgroundColor: 'var(--bg-inset)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              >
                <Upload className="w-3.5 h-3.5" />
                {uploading ? 'Đang tải...' : 'Tải ảnh tủ điện thực tế (tùy chọn)'}
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleUploadPanelImage(f);
                  e.target.value = '';
                }}
              />
              {newPanelImg && (
                <span className="text-xs font-mono-tech" style={{ color: 'var(--accent-emerald)' }}>
                  ✓ Đã gắn ảnh
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={handleCreatePanel}
              className="px-4 py-1.5 rounded-lg text-xs font-semibold cursor-pointer"
              style={{ backgroundColor: 'var(--btn-primary-bg)', color: 'var(--btn-primary-text)' }}
            >
              Tạo sơ đồ tủ
            </button>
          </div>
        </div>
      )}

      {/* Main Layout: Canvas + Inspector */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
        {/* Interactive Canvas */}
        <div
          className="xl:col-span-8 rounded-xl border overflow-hidden"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        >
          <div
            className="px-4 py-2.5 border-b flex flex-wrap items-center justify-between gap-2 text-xs"
            style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
          >
            <div>
              <p className="font-semibold text-sm">{activePanel.name}</p>
              <p style={{ color: 'var(--text-muted)' }}>{activePanel.description}</p>
            </div>
            <span className="font-mono-tech text-[11px] px-2 py-0.5 rounded border" style={{ borderColor: 'var(--border-strong)', color: 'var(--text-secondary)' }}>
              {activePanel.hotspots.length} HOTSPOTS
            </span>
          </div>

          <div className="w-full overflow-x-auto bg-tech-grid">
            <div
              ref={canvasRef}
              onClick={handleCanvasClick}
              className={`relative w-full min-w-[540px] sm:min-w-0 overflow-hidden ${editMode ? 'cursor-crosshair' : ''}`}
            >
            {activePanel.imageUrl ? (
              <img
                src={activePanel.imageUrl}
                alt={activePanel.name}
                className="w-full h-auto block select-none pointer-events-none"
              />
            ) : activePanel.id === 'panel-mcc-02' ? (
              <MccCabinetSvg />
            ) : activePanel.id === 'panel-plc-safety-03' ? (
              <PlcSafetyCabinetSvg />
            ) : activePanel.id === 'panel-pid-water-04' ? (
              <PidWaterStationSvg />
            ) : activePanel.id === 'panel-robot-cell-05' ? (
              <RobotPackagingCellSvg />
            ) : (
              <DefaultCabinetSvg />
            )}

            {/* Hotspot Pins */}
            {[
              ...activePanel.hotspots,
              ...(draftHotspot ? [draftHotspot] : []),
            ].map((hs) => {
              const device = devices.find((d) => d.id === hs.deviceId);
              const color = device ? CATEGORY_MAP[device.category].color : '#22d3ee';
              const isSelected = hs.id === selectedHotspotId;

              return (
                <button
                  key={hs.id}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedHotspotId(hs.id);
                    if (draftHotspot && hs.id !== draftHotspot.id) {
                      setDraftHotspot(null);
                    }
                  }}
                  style={{
                    left: `${hs.x}%`,
                    top: `${hs.y}%`,
                    transform: 'translate(-50%, -50%)',
                    backgroundColor: isSelected ? color : 'var(--bg-surface)',
                    borderColor: color,
                    color: isSelected ? '#ffffff' : color,
                    boxShadow: isSelected
                      ? `0 0 0 4px rgba(34, 211, 238, 0.25), 0 6px 16px rgba(0,0,0,0.45)`
                      : '0 4px 10px rgba(0,0,0,0.4)',
                  }}
                  className={`absolute font-mono-tech text-[9px] sm:text-xs font-bold px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-full border-2 cursor-pointer transition-transform hover:scale-110 z-10 whitespace-nowrap ${
                    isSelected ? 'scale-110 hotspot-pulse z-20' : ''
                  }`}
                  title={`${hs.label} — ${device?.name || 'Chưa gắn thiết bị'}`}
                >
                  {hs.label}
                </button>
              );
            })}
            </div>
          </div>
        </div>

        {/* Right Side Inspector */}
        <div
          className="xl:col-span-4 rounded-xl border overflow-hidden sticky top-20"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        >
          <div
            className="px-4 py-3 border-b flex items-center justify-between"
            style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
          >
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider">
              <MapPin className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
              {editMode ? 'Chỉnh sửa Hotspot' : 'Chi tiết vị trí'}
            </div>
            {editingTarget && (
              <span className="font-mono-tech text-xs font-bold" style={{ color: 'var(--accent-amber)' }}>
                {editingTarget.label}
              </span>
            )}
          </div>

          <div className="p-4 space-y-4">
            {!editingTarget ? (
              <div className="py-10 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
                <Cpu className="w-10 h-10 mx-auto mb-2 opacity-60" />
                {editMode
                  ? 'Bấm bất kỳ vị trí nào trên sơ đồ tủ điện để đặt hotspot mới.'
                  : 'Bấm vào một tag (-Q1, -PLC, -U1...) trên tủ điện để xem thiết bị.'}
              </div>
            ) : editMode ? (
              /* Hotspot Editor Form */
              <div className="space-y-3 text-sm">
                <div>
                  <label className="text-xs font-medium block mb-1" style={{ color: 'var(--text-muted)' }}>
                    Nhãn IEC trên sơ đồ (VD: -Q1, -KM2, -B3)
                  </label>
                  <input
                    type="text"
                    value={editingTarget.label}
                    onChange={(e) => {
                      const next = { ...editingTarget, label: e.target.value };
                      if (draftHotspot?.id === next.id) setDraftHotspot(next);
                      else handleSaveHotspot(next);
                    }}
                    className="w-full px-3 py-2 rounded-lg border font-mono-tech text-sm"
                    style={{
                      backgroundColor: 'var(--bg-inset)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </div>

                <div>
                  <label className="text-xs font-medium block mb-1" style={{ color: 'var(--text-muted)' }}>
                    Liên kết với thiết bị trong thư viện
                  </label>
                  <select
                    value={editingTarget.deviceId}
                    onChange={(e) => {
                      const next = { ...editingTarget, deviceId: e.target.value };
                      if (draftHotspot?.id === next.id) setDraftHotspot(next);
                      else handleSaveHotspot(next);
                    }}
                    className="w-full px-3 py-2 rounded-lg border text-sm cursor-pointer"
                    style={{
                      backgroundColor: 'var(--bg-inset)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {devices.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name} ({d.code})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs font-mono-tech">
                  <div className="p-2 rounded border" style={{ backgroundColor: 'var(--bg-inset)', borderColor: 'var(--border-subtle)' }}>
                    X: {editingTarget.x}%
                  </div>
                  <div className="p-2 rounded border" style={{ backgroundColor: 'var(--bg-inset)', borderColor: 'var(--border-subtle)' }}>
                    Y: {editingTarget.y}%
                  </div>
                </div>

                <div>
                  <label className="text-xs font-medium block mb-1" style={{ color: 'var(--text-muted)' }}>
                    Vai trò trong tủ này
                  </label>
                  <textarea
                    rows={3}
                    value={editingTarget.note}
                    onChange={(e) => {
                      const next = { ...editingTarget, note: e.target.value };
                      if (draftHotspot?.id === next.id) setDraftHotspot(next);
                      else handleSaveHotspot(next);
                    }}
                    placeholder="Ghi chú chức năng cụ thể của thiết bị tại vị trí này..."
                    className="w-full px-3 py-2 rounded-lg border text-sm"
                    style={{
                      backgroundColor: 'var(--bg-inset)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </div>

                <div className="flex items-center gap-2 pt-1">
                  {draftHotspot && (
                    <button
                      type="button"
                      onClick={() => handleSaveHotspot(draftHotspot)}
                      className="flex-1 py-2 rounded-lg text-xs font-semibold cursor-pointer"
                      style={{ backgroundColor: 'var(--btn-primary-bg)', color: 'var(--btn-primary-text)' }}
                    >
                      Lưu điểm Hotspot này
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleDeleteHotspot(editingTarget.id)}
                    className="px-3 py-2 rounded-lg border text-xs font-medium cursor-pointer flex items-center gap-1"
                    style={{
                      backgroundColor: 'var(--accent-rose-soft)',
                      borderColor: 'var(--accent-rose)',
                      color: 'var(--accent-rose)',
                    }}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Xóa
                  </button>
                </div>
              </div>
            ) : linkedDevice ? (
              /* Read Inspector View */
              <div className="space-y-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className="text-[11px] font-medium px-2 py-0.5 rounded"
                      style={{
                        backgroundColor: CATEGORY_MAP[linkedDevice.category].softBg,
                        color: CATEGORY_MAP[linkedDevice.category].color,
                      }}
                    >
                      {CATEGORY_MAP[linkedDevice.category].label}
                    </span>
                    <span className="font-mono-tech text-[11px]" style={{ color: 'var(--text-muted)' }}>
                      {linkedDevice.code}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold leading-snug">{linkedDevice.name}</h3>
                  <p className="text-xs font-mono-tech" style={{ color: 'var(--text-muted)' }}>
                    {linkedDevice.englishName}
                  </p>
                </div>

                {activeHotspot?.note && (
                  <div
                    className="p-3 rounded-lg border text-xs leading-relaxed"
                    style={{
                      backgroundColor: 'var(--accent-primary-soft)',
                      borderColor: 'rgba(34,211,238,0.35)',
                    }}
                  >
                    <span className="font-semibold block mb-0.5" style={{ color: 'var(--accent-primary)' }}>
                      Vai trò trong tủ này:
                    </span>
                    {activeHotspot.note}
                  </div>
                )}

                {/* Quick IEC + Wiring mini preview */}
                <div className="grid grid-cols-1 gap-2.5">
                  <div className="rounded-lg border p-2.5 bg-tech-grid" style={{ borderColor: 'var(--border-subtle)' }}>
                    <span className="text-[10px] font-mono-tech uppercase block mb-1" style={{ color: 'var(--text-muted)' }}>
                      Ký hiệu IEC
                    </span>
                    <div className="h-24 flex items-center justify-center">
                      {linkedDevice.iecSymbolImage ? (
                        <img src={linkedDevice.iecSymbolImage} alt="IEC" className="max-h-full object-contain" />
                      ) : (
                        <IecSymbolSvg preset={linkedDevice.visualPreset} className="w-full h-full max-w-[160px]" />
                      )}
                    </div>
                  </div>
                  <div className="rounded-lg border p-2.5 bg-tech-grid" style={{ borderColor: 'var(--border-subtle)' }}>
                    <span className="text-[10px] font-mono-tech uppercase block mb-1" style={{ color: 'var(--text-muted)' }}>
                      Đấu dây nhanh
                    </span>
                    <div className="h-28 flex items-center justify-center">
                      {linkedDevice.wiringImage ? (
                        <img src={linkedDevice.wiringImage} alt="Wiring" className="max-h-full object-contain" />
                      ) : (
                        <WiringDiagramSvg preset={linkedDevice.visualPreset} className="w-full h-full" />
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1">
                  {linkedDevice.voltages.map((v) => (
                    <span
                      key={v}
                      className="font-mono-tech text-[10px] px-2 py-0.5 rounded border"
                      style={{
                        backgroundColor: 'var(--accent-amber-soft)',
                        borderColor: 'rgba(245,158,11,0.35)',
                        color: 'var(--accent-amber)',
                      }}
                    >
                      {v}
                    </span>
                  ))}
                  {linkedDevice.signals.slice(0, 4).map((s) => (
                    <span
                      key={s}
                      className="font-mono-tech text-[10px] px-2 py-0.5 rounded border"
                      style={{
                        backgroundColor: 'var(--bg-inset)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onOpenDevice(linkedDevice)}
                  className="w-full py-2.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
                  style={{ backgroundColor: 'var(--btn-primary-bg)', color: 'var(--btn-primary-text)' }}
                >
                  <Eye className="w-4 h-4" />
                  Xem Datasheet đầy đủ
                </button>
              </div>
            ) : null}

            {/* Quick hotspot jump list */}
            {activePanel.hotspots.length > 0 && (
              <div className="pt-3 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                <p className="text-[11px] font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>
                  Danh sách thiết bị trên sơ đồ
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {activePanel.hotspots.map((hs) => {
                    const active = hs.id === selectedHotspotId;
                    return (
                      <button
                        key={hs.id}
                        type="button"
                        onClick={() => setSelectedHotspotId(hs.id)}
                        className="font-mono-tech text-[11px] px-2 py-1 rounded border cursor-pointer transition-colors"
                        style={{
                          backgroundColor: active ? 'var(--accent-primary-soft)' : 'var(--bg-inset)',
                          borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                          color: active ? 'var(--accent-primary)' : 'var(--text-secondary)',
                        }}
                      >
                        {hs.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
