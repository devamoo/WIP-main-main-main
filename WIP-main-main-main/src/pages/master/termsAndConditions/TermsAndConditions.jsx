import React, { useState, useEffect } from "react";
import {
  Plus,
  Trash2,
  Check,
  X,
  CheckCircle2,
  XCircle,
  Save,
  FileCheck,
  Star,
  Scale,
  Truck,
  CreditCard,
  Wrench,
  FileText,
  Shield,
  Clock,
  User,
  AlertCircle,
  Settings,
} from "lucide-react";
import {
  getGlobalTerms,
  saveGlobalTerms,
  getCategories,
  saveCategories,
} from "../../../data/termsStorage";


const ListEditor = ({
  title,
  icon,
  initialItems,
  onSave,
  placeholder,
  accent,
  readOnly = false,
}) => {
  // items: Array<{ text: string, isDefault: boolean }>
  const [items, setItems] = useState(initialItems || []);
  const [isDirty, setIsDirty] = useState(false);

  useEffect(() => {
    setItems(initialItems || []);
    setIsDirty(false);
  }, [initialItems]);

  const bullet =
    accent === "emerald"
      ? "bg-emerald-100 text-emerald-700"
      : "bg-red-100 text-red-600";
  const headerTint =
    accent === "emerald"
      ? "from-emerald-50/60 to-white"
      : "from-red-50/60 to-white";

  const validItems = items.filter((i) => i.text.trim() !== "");
  const initialValidItems = (initialItems || []).filter(
    (i) => i.text.trim() !== "",
  );
  const showSave =
    !readOnly &&
    isDirty &&
    JSON.stringify(validItems) !== JSON.stringify(initialValidItems);

  const handleUpdate = (idx, value) => {
    const newItems = [...items];
    newItems[idx] = { ...newItems[idx], text: value };
    setItems(newItems);
    setIsDirty(true);
  };

  const handleToggleDefault = (idx) => {
    const newItems = [...items];
    newItems[idx] = { ...newItems[idx], isDefault: !newItems[idx].isDefault };
    setItems(newItems);
    setIsDirty(true);
  };

  const handleAdd = () => {
    if (items.some((item) => item.text.trim() === "")) return;
    setItems([{ text: "", isDefault: false }, ...items]);
  };

  const handleRemove = (idx) => {
    const newItems = items.filter((_, i) => i !== idx);
    setItems(newItems);
    setIsDirty(true);
  };

  const handleToggleAllDefault = () => {
    // If all valid items are already default, clear all defaults;
    // otherwise mark every item as default.
    const valid = items.filter((i) => i.text.trim() !== "");
    const allDefault = valid.length > 0 && valid.every((i) => i.isDefault);
    setItems(items.map((i) => ({ ...i, isDefault: !allDefault })));
    setIsDirty(true);
  };

  const handleSaveClick = () => {
    setItems(validItems);
    onSave(validItems);
    setIsDirty(false);
  };

  return (
    <div className="bg-white rounded-2xl border border-bordergray shadow-[0_1px_3px_rgba(15,23,42,0.04)] overflow-hidden">
      <div
        className={`px-4 py-3 border-b border-bordergray bg-linear-to-r ${headerTint} flex items-center justify-between`}
      >
        <div className="flex items-center gap-2">
          {icon}
          <h3 className="text-[12px] font-bold text-textcolor">{title}</h3>
          <span className="text-[10px] font-semibold text-text-muted bg-white/70 px-1.5 py-0.5 rounded-md border border-bordergray">
            {validItems.length}
          </span>
        </div>
        <div className="flex items-center gap-3">
          {showSave && (
            <button
              type="button"
              onClick={handleSaveClick}
              className="flex items-center gap-1 text-[11px] font-semibold bg-linear-to-br from-select-blue to-primary text-white bg-emerald-50 px-2 py-1 rounded-md transition-colors cursor-pointer"
            >
              <Save size={12} /> Save
            </button>
          )}
          {!readOnly && (
            <button
              type="button"
              onClick={handleAdd}
              className="flex items-center gap-1 text-[11px] font-semibold text-select-blue hover:text-primary cursor-pointer"
            >
              <Plus size={12} /> Add
            </button>
          )}
        </div>
      </div>

      <div className="p-3 space-y-2 max-h-[400px] overflow-y-auto overscroll-contain scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {/* Select All + Add to Default row */}
        {items.length > 0 && !readOnly && (
          <div className="sticky -top-3 bg-white z-10 flex items-center justify-end pb-2 mb-1 border-b border-bordergray/50 -mx-3 px-3 -mt-3">
            <button
              type="button"
              onClick={handleToggleAllDefault}
              className={`flex items-center gap-1 text-[10px] font-semibold transition-colors cursor-pointer ${
                items.filter((i) => i.text.trim() !== "").length > 0 &&
                items
                  .filter((i) => i.text.trim() !== "")
                  .every((i) => i.isDefault)
                  ? "text-amber-500 hover:text-amber-600"
                  : "text-amber-600 hover:text-amber-700"
              }`}
            >
              <Star
                size={11}
                fill={
                  items.filter((i) => i.text.trim() !== "").length > 0 &&
                  items
                    .filter((i) => i.text.trim() !== "")
                    .every((i) => i.isDefault)
                    ? "currentColor"
                    : "none"
                }
              />{" "}
              Select All as Default
            </button>
          </div>
        )}
        {items.map((item, idx) => (
          <div key={idx} className="flex items-start gap-2 group">
            <span
              className={`mt-2 h-4 w-4 rounded-full flex items-center justify-center shrink-0 ${bullet}`}
            >
              {accent === "emerald" ? (
                <Check size={9} strokeWidth={3} />
              ) : (
                <X size={9} strokeWidth={3} />
              )}
            </span>
            <input
              type="text"
              value={item.text}
              onChange={(e) => handleUpdate(idx, e.target.value)}
              placeholder={placeholder}
              disabled={readOnly}
              className={`bg-bg-soft border border-transparent text-[11.5px] text-textcolor rounded-lg px-2.5 py-1.5 w-full focus:outline-none focus:bg-white focus:border-select-blue/40 placeholder:text-text-subtle ${
                readOnly ? "cursor-not-allowed opacity-80" : ""
              }`}
            />
            {/* Default toggle */}
            {!readOnly && (
              <button
                type="button"
                onClick={() => handleToggleDefault(idx)}
                className={`h-7 w-7 flex items-center justify-center rounded-md shrink-0 transition-colors cursor-pointer ${
                  item.isDefault
                    ? "text-amber-500 bg-amber-50"
                    : "text-text-subtle hover:text-amber-500 hover:bg-amber-50 opacity-0 group-hover:opacity-100"
                }`}
                title={
                  item.isDefault ? "Remove from default" : "Set as default"
                }
              >
                <Star
                  size={12}
                  fill={item.isDefault ? "currentColor" : "none"}
                />
              </button>
            )}
            {!readOnly && (
              <button
                type="button"
                onClick={() => handleRemove(idx)}
                className="h-7 w-6 flex items-center justify-center rounded-md text-text-subtle hover:text-red-500 hover:bg-red-50 transition-colors shrink-0 opacity-0 group-hover:opacity-100 cursor-pointer"
                title="Remove item"
              >
                <Trash2 size={11} />
              </button>
            )}
          </div>
        ))}
        {items.length === 0 &&
          (readOnly ? (
            <div className="w-full text-center py-4 text-[11px] text-text-subtle italic border border-dashed border-bordergray rounded-lg">
              No entries configured
            </div>
          ) : (
            <button
              type="button"
              onClick={handleAdd}
              className="w-full text-[11px] text-text-subtle border border-dashed border-bordergray rounded-lg py-3 hover:border-select-blue hover:text-select-blue transition-colors cursor-pointer"
            >
              + Add your first entry
            </button>
          ))}
      </div>
    </div>
  );
};

const ICON_MAP = {
  Scale,
  Truck,
  CreditCard,
  Wrench,
  FileText,
  Shield,
  Clock,
  User,
  AlertCircle,
  Settings,
};

const TermsAndConditions = () => {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("STATUATORY");
  const [localData, setLocalData] = useState({
    inclusions: [],
    exclusions: [],
  });

  // Modal state for Add Category
  const [isAddCategoryOpen, setIsAddCategoryOpen] = useState(false);
  const [newCatLabel, setNewCatLabel] = useState("");
  const [newCatDesc, setNewCatDesc] = useState("");
  const [newCatIcon, setNewCatIcon] = useState("FileText");

  useEffect(() => {
    const loaded = getCategories();
    setCategories(loaded);
  }, []);

  useEffect(() => {
    if (selectedCategory) {
      const data = getGlobalTerms(selectedCategory);
      setLocalData(data);
    }
  }, [selectedCategory]);

  const handleListSave = (key, newItems) => {
    const updatedData = { ...localData, [key]: newItems };
    setLocalData(updatedData);
    saveGlobalTerms(selectedCategory, updatedData);
  };

  const getCategoryCount = (catId) => {
    if (catId === selectedCategory) {
      return (localData.inclusions?.length || 0) + (localData.exclusions?.length || 0);
    }
    const data = getGlobalTerms(catId);
    return (data.inclusions?.length || 0) + (data.exclusions?.length || 0);
  };

  const handleAddCategorySubmit = (e) => {
    e.preventDefault();
    if (!newCatLabel.trim()) return;

    const id = newCatLabel.toUpperCase().trim().replace(/[^A-Z0-9_]+/g, "_");
    
    // Check if ID already exists
    if (categories.some((c) => c.id === id)) {
      alert("A category with this name or similar name already exists.");
      return;
    }

    const newCat = {
      id,
      label: newCatLabel.trim(),
      desc: newCatDesc.trim() || "Custom terms category",
      icon: newCatIcon,
    };

    const updatedCategories = [...categories, newCat];
    setCategories(updatedCategories);
    saveCategories(updatedCategories);

    // Initialize terms
    saveGlobalTerms(id, { inclusions: [], exclusions: [] });

    // Select the new category
    setSelectedCategory(id);

    // Reset fields and close modal
    setNewCatLabel("");
    setNewCatDesc("");
    setNewCatIcon("FileText");
    setIsAddCategoryOpen(false);
  };

  const handleDeleteCategory = (catId) => {
    if (window.confirm("Are you sure you want to delete this category and all its terms?")) {
      const updated = categories.filter((c) => c.id !== catId);
      setCategories(updated);
      saveCategories(updated);

      if (selectedCategory === catId) {
        setSelectedCategory(updated[0]?.id || "STATUATORY");
      }

      // Clean up localStorage for this category's terms
      try {
        const rawTerms = localStorage.getItem("globalTerms");
        if (rawTerms) {
          const parsed = JSON.parse(rawTerms);
          delete parsed[catId];
          localStorage.setItem("globalTerms", JSON.stringify(parsed));
        }
      } catch (err) {
        console.error("Error deleting category terms", err);
      }
    }
  };

  const activeCategoryMeta = categories.find((c) => c.id === selectedCategory) || categories[0] || { label: "Statutory", desc: "" };

  return (
    <div className="bg-overallbg font-sans h-full overflow-y-auto pb-28">
      {/* Header Banner */}
      <div className="sticky top-0 z-30 bg-overallbg/80 backdrop-blur-xl border-b border-bordergray/70">
        <div className="px-6 py-4 flex justify-between items-center flex-wrap gap-3">
          <div className="flex gap-3">
            <div className="relative h-11 w-11 rounded-xl bg-linear-to-br from-select-blue to-primary text-white flex items-center justify-center shadow-lg shadow-select-blue/20">
              <FileCheck size={18} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-[20px] font-bold text-textcolor leading-tight">
                  Terms & Conditions Master
                </h1>
                <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Global Templates
                </span>
              </div>
              <p className="text-[12px] text-text-muted mt-0.5">
                Configure global inclusions and exclusions across standard and custom categories
              </p>
            </div>
          </div>
          <div>
            <button
              type="button"
              onClick={() => setIsAddCategoryOpen(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-linear-to-br from-select-blue to-primary text-white text-[11.5px] font-bold shadow-md shadow-select-blue/15 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
            >
              <Plus size={13} /> Add Category
            </button>
          </div>
        </div>
      </div>

      {/* Categories Tabs Selector */}
      <div className="px-6 pt-5">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
          {categories.map((cat) => {
            const Icon = ICON_MAP[cat.icon] || FileText;
            const isActive = selectedCategory === cat.id;
            const counts = getCategoryCount(cat.id);
            return (
              <div key={cat.id} className="relative group/tab">
                <button
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`w-full flex flex-col items-start text-left p-3.5 rounded-xl border transition-all duration-200 shadow-xs cursor-pointer group ${
                    isActive
                      ? "bg-linear-to-br from-select-blue to-primary text-white border-transparent shadow-md shadow-select-blue/10 scale-[1.01]"
                      : "bg-white border-bordergray hover:border-select-blue/30 hover:bg-bg-soft/50 text-textcolor"
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <div
                      className={`h-8 w-8 rounded-lg flex items-center justify-center transition-colors ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-select-blue/5 text-select-blue group-hover:bg-select-blue/10"
                      }`}
                    >
                      <Icon size={15} />
                    </div>
                    <span
                      className={`text-[9.5px] font-semibold px-2 py-0.5 rounded-full transition-colors ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-bg-soft text-text-muted border border-bordergray"
                      }`}
                    >
                      {counts} {counts === 1 ? "item" : "items"}
                    </span>
                  </div>
                  <h3 className={`text-[12.5px] font-bold mt-3 leading-tight transition-colors ${isActive ? "text-white" : "text-textcolor"}`}>
                    {cat.label}
                  </h3>
                  <p className={`text-[10px] mt-1 transition-colors leading-normal ${isActive ? "text-white/80" : "text-text-muted"}`}>
                    {cat.desc}
                  </p>
                </button>
                
                {/* Delete button for custom categories */}
                {!["STATUATORY", "DELIVERY", "PAYMENTS", "TECHNICAL", "GENERAL"].includes(cat.id) && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteCategory(cat.id);
                    }}
                    className={`absolute top-2 right-2 h-5.5 w-5.5 rounded-md flex items-center justify-center transition-all opacity-0 group-hover/tab:opacity-100 cursor-pointer ${
                      isActive
                        ? "bg-white/10 hover:bg-white/20 text-white/90 hover:text-white"
                        : "bg-slate-50 hover:bg-red-50 text-text-subtle hover:text-red-500 border border-bordergray shadow-xs"
                    }`}
                    title="Delete category"
                  >
                    <Trash2 size={11} />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Lists Editor Section */}
      <div className="px-6 py-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
          <ListEditor
            key={`${selectedCategory}-inclusions`}
            title={`${activeCategoryMeta.label} Inclusions`}
            icon={<CheckCircle2 size={13} className="text-emerald-600" />}
            accent="emerald"
            initialItems={localData.inclusions || []}
            onSave={(newItems) => handleListSave("inclusions", newItems)}
            placeholder={`e.g. ${activeCategoryMeta.label} standard inclusions`}
          />
          <ListEditor
            key={`${selectedCategory}-exclusions`}
            title={`${activeCategoryMeta.label} Exclusions`}
            icon={<XCircle size={13} className="text-red-500" />}
            accent="red"
            initialItems={localData.exclusions || []}
            onSave={(newItems) => handleListSave("exclusions", newItems)}
            placeholder={`e.g. ${activeCategoryMeta.label} standard exclusions`}
          />
        </div>
      </div>

      {/* Add Category Modal */}
      {isAddCategoryOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-bordergray shadow-2xl w-full max-w-md overflow-hidden animate-[fadeIn_0.2s_ease-out]">
            <div className="px-5 py-4 border-b border-bordergray flex items-center justify-between bg-bg-soft/50">
              <h3 className="text-[13px] font-bold text-textcolor">Create Custom Category</h3>
              <button
                type="button"
                onClick={() => setIsAddCategoryOpen(false)}
                className="h-7 w-7 rounded-lg flex items-center justify-center text-text-subtle hover:bg-bg-soft transition-colors cursor-pointer"
              >
                <X size={15} />
              </button>
            </div>
            
            <form onSubmit={handleAddCategorySubmit} className="p-5 space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-text-muted uppercase tracking-wider mb-1">
                  Category Name
                </label>
                <input
                  type="text"
                  required
                  value={newCatLabel}
                  onChange={(e) => setNewCatLabel(e.target.value)}
                  placeholder="e.g. Quality Control"
                  className="w-full bg-bg-soft border border-bordergray rounded-lg px-3 py-2 text-[11.5px] text-textcolor focus:outline-none focus:bg-white focus:border-select-blue"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-text-muted uppercase tracking-wider mb-1">
                  Description
                </label>
                <input
                  type="text"
                  value={newCatDesc}
                  onChange={(e) => setNewCatDesc(e.target.value)}
                  placeholder="e.g. Inspection & standards compliance"
                  className="w-full bg-bg-soft border border-bordergray rounded-lg px-3 py-2 text-[11.5px] text-textcolor focus:outline-none focus:bg-white focus:border-select-blue"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-text-muted uppercase tracking-wider mb-1">
                  Select Icon
                </label>
                <div className="grid grid-cols-5 gap-2 border border-bordergray rounded-lg p-2.5 bg-bg-soft">
                  {Object.keys(ICON_MAP).map((iconName) => {
                    const TargetIcon = ICON_MAP[iconName];
                    const isSelected = newCatIcon === iconName;
                    return (
                      <button
                        key={iconName}
                        type="button"
                        onClick={() => setNewCatIcon(iconName)}
                        className={`h-9 w-9 rounded-lg flex items-center justify-center transition-all cursor-pointer ${
                          isSelected
                            ? "bg-select-blue text-white shadow-md shadow-select-blue/20 animate-scale"
                            : "bg-white border border-bordergray text-text-muted hover:border-select-blue/50 hover:text-select-blue"
                        }`}
                        title={iconName}
                      >
                        <TargetIcon size={16} />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddCategoryOpen(false)}
                  className="px-4 py-2 rounded-lg border border-bordergray text-[11px] font-semibold text-text-muted hover:bg-bg-soft transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-linear-to-br from-select-blue to-primary text-white text-[11px] font-semibold shadow-md shadow-select-blue/10 hover:shadow-lg transition-all cursor-pointer"
                >
                  Save Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TermsAndConditions;