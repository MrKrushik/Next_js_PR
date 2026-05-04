"use client";

import { useState, useEffect } from "react";
import { formInventoryDataType } from "../utils/type";
import {
  Package,
  IndianRupee,
  Edit,
  Trash2,
  AlertCircle,
  PlusCircle,
  TrendingUp,
  Download,
  Eye,
  ShoppingCart,
  PackageOpen,
  BarChart3,
  MoreVertical,
  Leaf,
  Sprout
} from "lucide-react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

export default function ViewInventory() {
  const [allProducts, setAllProducts] = useState<formInventoryDataType[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<formInventoryDataType | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const stored = localStorage.getItem("products");
    if (stored) {
      setAllProducts(JSON.parse(stored));
    }
  }, []);

  const deleteProduct = (id: number) => {
    const updated = allProducts.filter((p) => p.id !== id);
    setAllProducts(updated);
    localStorage.setItem("products", JSON.stringify(updated));
    toast.success("Medicine removed from inventory");
  };

  const openProductModal = (product: formInventoryDataType) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  return (
    <div className="min-h-screen bg-[#FDFCF9] pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10 gap-6">
          <div className="flex items-center space-x-5">
            <div className="w-14 h-14 bg-emerald-600 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-200 rotate-3">
              <Sprout className="w-7 h-7 text-white -rotate-3" />
            </div>
            <div>
              <h1 className="text-3xl font-black text-stone-900 tracking-tight">Agri-Med Inventory</h1>
              <p className="text-stone-500 font-medium italic">Tracking health for your harvest</p>
            </div>
          </div>
          <button
            onClick={() => router.push("/addProduct")}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-2xl font-bold shadow-xl shadow-emerald-100 transition-all flex items-center justify-center space-x-3 active:scale-95"
          >
            <PlusCircle className="w-5 h-5" />
            <span>New Batch</span>
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {[
            { label: "Total Medicines", val: allProducts.length, icon: <ShoppingCart />, color: "emerald" },
            { label: "Categories", val: new Set(allProducts.map(p => p.category)).size, icon: <BarChart3 />, color: "amber" },
            { label: "Stock Types", val: new Set(allProducts.map(p => p.stockStatus)).size, icon: <Package />, color: "lime" },
            { label: "Avg Unit Price", val: `₹${allProducts.length > 0 ? Math.round(allProducts.reduce((sum, p) => sum + p.productPrice, 0) / allProducts.length).toLocaleString('en-IN') : 0}`, icon: <IndianRupee />, color: "stone" }
          ].map((stat, i) => (
            <div key={i} className="bg-white rounded-[2rem] p-6 border border-stone-100 shadow-sm hover:shadow-xl hover:shadow-emerald-900/5 transition-all">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 bg-${stat.color}-50 rounded-2xl flex items-center justify-center text-${stat.color}-600`}>
                  {stat.icon}
                </div>
                <TrendingUp className="w-4 h-4 text-emerald-500 opacity-50" />
              </div>
              <h3 className="text-3xl font-black text-stone-800">{stat.val}</h3>
              <p className="text-stone-400 text-sm font-bold uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Inventory Table Container */}
        <div className="bg-white rounded-[2.5rem] shadow-sm border border-stone-100 overflow-hidden mb-8">
          <div className="px-8 py-6 border-b border-stone-50 flex items-center justify-between bg-stone-50/50">
            <h2 className="font-black text-stone-800 uppercase tracking-widest text-sm">Live Stock Sheet</h2>
            <button className="flex items-center space-x-2 text-emerald-600 font-bold text-sm hover:bg-emerald-50 px-4 py-2 rounded-xl transition-all">
              <Download className="w-4 h-4" />
              <span>Export CSV</span>
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-[11px] font-black text-stone-400 uppercase tracking-[0.15em] bg-white">
                  <th className="px-8 py-5">Product Details</th>
                  <th className="px-8 py-5">Value</th>
                  <th className="px-8 py-5">Quantity</th>
                  <th className="px-8 py-5">Stock Health</th>
                  <th className="px-8 py-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-50">
                {allProducts.length > 0 ? (
                  allProducts.map((product: formInventoryDataType) => (
                    <tr key={product.id} className="group hover:bg-emerald-50/30 transition-colors">
                      <td className="px-8 py-5">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-stone-100 rounded-xl flex items-center justify-center mr-4 group-hover:bg-emerald-100 transition-colors text-stone-400 group-hover:text-emerald-600">
                            <Leaf className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="font-bold text-stone-800">{product.medicineName}</p>
                            <p className="text-xs text-stone-400 uppercase font-bold tracking-tighter">{product.category}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-5 font-black text-stone-700">₹{product.productPrice.toLocaleString('en-IN')}</td>
                      <td className="px-8 py-5">
                        <span className="text-sm font-bold text-stone-600">{product.productQuantity} Units</span>
                      </td>
                      <td className="px-8 py-5">
                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                          product.stockStatus === "In Stock" ? "bg-emerald-100 text-emerald-700" : 
                          product.stockStatus === "Low Stock" ? "bg-amber-100 text-amber-700" : "bg-rose-100 text-rose-700"
                        }`}>
                          {product.stockStatus}
                        </span>
                      </td>
                      <td className="px-8 py-5 text-right">
                        <div className="flex items-center justify-end space-x-1">
                          <button onClick={() => openProductModal(product)} className="p-2.5 text-stone-400 hover:text-emerald-600 hover:bg-white rounded-xl transition-all"><Eye className="w-4 h-4" /></button>
                          <button onClick={() => router.push(`/editProduct/${product.id}`)} className="p-2.5 text-stone-400 hover:text-amber-600 hover:bg-white rounded-xl transition-all"><Edit className="w-4 h-4" /></button>
                          <button onClick={() => deleteProduct(product.id)} className="p-2.5 text-stone-400 hover:text-rose-600 hover:bg-white rounded-xl transition-all"><Trash2 className="w-4 h-4" /></button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="py-20 text-center">
                      <PackageOpen className="w-16 h-16 text-stone-200 mx-auto mb-4" />
                      <p className="text-stone-400 font-bold uppercase tracking-widest text-sm">Barn is empty</p>
                      <button onClick={() => router.push("/addProduct")} className="mt-4 text-emerald-600 font-black text-xs hover:underline uppercase tracking-tighter">Stock up now</button>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Farming Styled Modal */}
        {isModalOpen && selectedProduct && (
          <div className="fixed inset-0 backdrop-blur-xl bg-stone-900/20 flex items-center justify-center z-[100] p-6">
            <div className="bg-white rounded-[3rem] max-w-2xl w-full overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
              <div className="bg-emerald-600 p-10 text-white relative">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-xs font-black uppercase tracking-[0.3em] opacity-60">Medicine Profile</span>
                    <h2 className="text-4xl font-black mt-2 leading-tight">{selectedProduct.medicineName}</h2>
                  </div>
                  <button onClick={closeModal} className="p-3 bg-white/10 hover:bg-white/20 rounded-2xl transition-all">
                    <AlertCircle className="w-6 h-6" />
                  </button>
                </div>
              </div>

              <div className="p-10 space-y-6 max-h-[70vh] overflow-y-auto">
                {/* Basic Info Grid */}
                <div className="grid grid-cols-2 gap-6">
                  <div className="p-4 bg-stone-50 rounded-2xl">
                    <p className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-1">Medicine ID</p>
                    <p className="text-lg font-bold text-stone-800">{selectedProduct.medicineId}</p>
                  </div>
                  <div className="p-4 bg-stone-50 rounded-2xl">
                    <p className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-1">Category</p>
                    <p className="text-lg font-bold text-stone-800">{selectedProduct.category}</p>
                  </div>
                </div>

                {/* Price & Quantity */}
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-stone-400 uppercase tracking-widest">Pricing</p>
                    <p className="text-3xl font-black text-stone-800">₹{selectedProduct.productPrice}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-stone-400 uppercase tracking-widest">Inventory Level</p>
                    <p className="text-3xl font-black text-emerald-600">{selectedProduct.productQuantity} <span className="text-sm text-stone-400 uppercase">Units</span></p>
                  </div>
                </div>

                {/* Brand & Chemical */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
                    <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-1">Brand Name</p>
                    <p className="text-base font-bold text-blue-900">{selectedProduct.brandName}</p>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-2xl border border-purple-100">
                    <p className="text-[10px] font-black text-purple-400 uppercase tracking-widest mb-1">Chemical Name</p>
                    <p className="text-base font-bold text-purple-900">{selectedProduct.chemicalName}</p>
                  </div>
                </div>

                {/* Disease & Usage */}
                <div className="p-4 bg-red-50 rounded-2xl border border-red-100">
                  <p className="text-[10px] font-black text-red-400 uppercase tracking-widest mb-1">Targets</p>
                  <p className="text-base font-bold text-red-900">{selectedProduct.diseaseName}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-yellow-50 rounded-2xl border border-yellow-100">
                    <p className="text-[10px] font-black text-yellow-600 uppercase tracking-widest mb-1">Dosage Per Acre</p>
                    <p className="text-base font-bold text-yellow-900">{selectedProduct.dosagePerAcre}</p>
                  </div>
                  <div className="p-4 bg-cyan-50 rounded-2xl border border-cyan-100">
                    <p className="text-[10px] font-black text-cyan-600 uppercase tracking-widest mb-1">Mixing Ratio</p>
                    <p className="text-base font-bold text-cyan-900">{selectedProduct.mixingRatio}</p>
                  </div>
                </div>

                <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
                  <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">Usage Method</p>
                  <p className="text-base font-bold text-indigo-900">{selectedProduct.usageMethod}</p>
                </div>

                {/* Crop Compatibility */}
                <div className="p-6 bg-emerald-50 rounded-[2rem] border border-emerald-100">
                  <h4 className="font-black text-emerald-800 uppercase tracking-widest text-xs mb-3">Suitable Crops</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.suitableCrop?.length > 0 ? selectedProduct.suitableCrop.map((c, i) => (
                      <span key={i} className="px-4 py-2 bg-white text-emerald-700 rounded-xl text-xs font-bold border border-emerald-200 shadow-sm">
                        🌿 {c}
                      </span>
                    )) : <span className="text-stone-500 text-sm">No crops specified</span>}
                  </div>
                </div>

                {/* Stock Status */}
                <div className="p-4 bg-stone-50 rounded-2xl">
                  <p className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-2">Stock Status</p>
                  <span className={`inline-block px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest ${
                    selectedProduct.stockStatus === "In Stock" ? "bg-emerald-100 text-emerald-700" : 
                    selectedProduct.stockStatus === "Low Stock" ? "bg-amber-100 text-amber-700" : "bg-rose-100 text-rose-700"
                  }`}>
                    {selectedProduct.stockStatus}
                  </span>
                </div>

                {/* Supplier Info */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-stone-50 rounded-2xl">
                    <p className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-1">Supplier</p>
                    <p className="text-sm font-bold text-stone-800">{selectedProduct.supplierName}</p>
                  </div>
                  <div className="p-4 bg-stone-50 rounded-2xl">
                    <p className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-1">Reorder Level</p>
                    <p className="text-sm font-bold text-stone-800">{selectedProduct.reorderLevel} units</p>
                  </div>
                </div>

                {/* Description */}
                <div className="p-4 bg-stone-50 rounded-2xl">
                  <p className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-2">Description</p>
                  <p className="text-sm text-stone-700 leading-relaxed">{selectedProduct.productDescription || "No description available"}</p>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 pt-4 border-t border-stone-100">
                  <button onClick={() => router.push(`/editProduct/${selectedProduct.id}`)} className="flex-1 py-5 bg-emerald-600 text-white rounded-[1.5rem] font-black uppercase tracking-widest text-xs hover:bg-emerald-700 transition-all active:scale-95">Update Record</button>
                  <button onClick={() => { deleteProduct(selectedProduct.id); closeModal(); }} className="flex-1 py-5 bg-rose-100 text-rose-600 rounded-[1.5rem] font-black uppercase tracking-widest text-xs hover:bg-rose-200 transition-all">Delete</button>
                  <button onClick={closeModal} className="px-8 py-5 bg-stone-100 text-stone-500 rounded-[1.5rem] font-black uppercase tracking-widest text-xs hover:bg-stone-200 transition-all">Close</button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}