"use client";

import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { formInventoryDataType, categoryList, tagList, cropList, usageMethodList } from "../utils/type";

export default function AddInventory() {
  const stockList = ["In Stock", "Out of Stock", "Low Stock"];

  const [formData, setFormData] = useState<formInventoryDataType>({
    id: Math.floor(Math.random() * 10000),
    medicineId: "",
    medicineName: "",
    brandName: "",
    chemicalName: "",
    category: "",
    suitableCrop: [],
    diseaseName: "",
    dosagePerAcre: "",
    mixingRatio: "",
    usageMethod: "",
    productPrice: 0,
    productQuantity: 0,
    stockStatus: "",
    supplierName: "",
    reorderLevel: 0,
    productDescription: ""
  });

  const [errorForm, setErrorForm] = useState<any>({});

  const [allProducts, setAllProducts] = useState<formInventoryDataType[]>([]);

  useEffect(() => {
    // Initialize products from localStorage on client side
    const storedProducts = localStorage.getItem('products');
    if (storedProducts) {
      setAllProducts(JSON.parse(storedProducts));
    }
  }, []);

  useEffect(() => {
    // Save products to localStorage whenever they change
    if (allProducts.length > 0) {
      localStorage.setItem("products", JSON.stringify(allProducts));
    }
  }, [allProducts]);

  const onSubmit = (event: any) => {
    event.preventDefault();

    if (!validation()) return;

    setAllProducts(prev => [...prev, formData]);
    toast.success("Medicine added successfully...");

    setFormData({
      id: Math.floor(Math.random() * 10000),
      medicineId: "",
      medicineName: "",
      brandName: "",
      chemicalName: "",
      category: "",
      suitableCrop: [],
      diseaseName: "",
      dosagePerAcre: "",
      mixingRatio: "",
      usageMethod: "",
      productPrice: 0,
      productQuantity: 0,
      stockStatus: "",
      supplierName: "",
      reorderLevel: 0,
      productDescription: ""
    });
  };

  const onHandleChange = (event: any) => {
    const { name, value } = event.target;

    setFormData(prev => ({
      ...prev,
      [name]:
        name === "productPrice" ||
          name === "productQuantity" ||
          name === "reorderLevel"
          ? Number(value)
          : value
    }));
  };

  const onCropChange = (event: any) => {
    const { value, checked } = event.target;

    setFormData(prev => ({
      ...prev,
      suitableCrop: checked
        ? [...prev.suitableCrop, value]
        : prev.suitableCrop.filter((crop: string) => crop !== value)
    }));
  };

  const validation = () => {
    const error: any = {};

    if (!formData.medicineId.trim()) error.medicineId = "Required";
    if (!formData.medicineName.trim()) error.medicineName = "Required";
    if (!formData.brandName.trim()) error.brandName = "Required";
    if (!formData.chemicalName.trim()) error.chemicalName = "Required";
    if (!formData.category.trim()) error.category = "Required";
    if (formData.suitableCrop.length === 0) error.suitableCrop = "Required";
    if (!formData.diseaseName.trim()) error.diseaseName = "Required";
    if (!formData.dosagePerAcre.trim()) error.dosagePerAcre = "Required";
    if (!formData.mixingRatio.trim()) error.mixingRatio = "Required";
    if (!formData.usageMethod.trim()) error.usageMethod = "Required";
    if (!formData.productPrice) error.productPrice = "Required";
    if (!formData.reorderLevel || formData.reorderLevel <= 0) error.reorderLevel = "Required (must be > 0)";
    if (!formData.stockStatus.trim()) error.stockStatus = "Required";
    if (!formData.supplierName.trim()) error.supplierName = "Required";
    if (!formData.productQuantity || formData.productQuantity <= 0) error.productQuantity = "Required (must be > 0)";
    if (!formData.productDescription.trim()) error.productDescription = "Required";

    setErrorForm(error);
    return Object.keys(error).length === 0;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-lime-50 py-25 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Enhanced Header Card */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-emerald-100 via-lime-100 to-emerald-100 text-emerald-800 rounded-full text-sm font-bold mb-6 shadow-lg border border-emerald-200 animate-pulse">
            <div className="w-3 h-3 bg-emerald-600 rounded-full animate-ping"></div>
            <span className="animate-pulse">Farm Medicine Management System</span>
            <div className="w-3 h-3 bg-lime-600 rounded-full animate-ping"></div>
          </div>
          <div className="relative">
            <h1 className="text-6xl font-black text-gray-900 mb-4 leading-tight">
              Add Farm
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-lime-500 to-emerald-600 bg-size-200 bg-pos-0 animate-gradient">
                Medicine
              </span>
            </h1>
            <div className="absolute -top-2 -right-4 w-16 h-16 bg-gradient-to-br from-emerald-100 to-lime-100 rounded-full flex items-center justify-center text-3xl animate-bounce shadow-lg">
              ➕
            </div>
            <div className="absolute -bottom-2 -left-4 w-12 h-12 bg-gradient-to-br from-lime-100 to-emerald-100 rounded-full flex items-center justify-center text-2xl animate-spin">
              🌿
            </div>
          </div>
          <p className="text-gray-600 text-xl max-w-2xl mx-auto leading-relaxed">
            Enter the details for the new medicine with our comprehensive management system
          </p>
          <div className="flex justify-center gap-4 mt-6">
            <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 rounded-full text-emerald-700 text-sm font-medium">
              <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
              Professional UI
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-lime-50 rounded-full text-lime-700 text-sm font-medium">
              <span className="w-2 h-2 bg-lime-500 rounded-full"></span>
              Modern Design
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-amber-50 rounded-full text-amber-700 text-sm font-medium">
              <span className="w-2 h-2 bg-amber-500 rounded-full"></span>
              Easy to Add
            </div>
          </div>
        </div>

        {/* Enhanced Form Card */}
        <form onSubmit={onSubmit} className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-emerald-100 transition-all duration-300 hover:shadow-3xl hover:scale-[1.02]">
          <div className="bg-gradient-to-r from-emerald-500 via-lime-500 to-emerald-500 p-1 animate-gradient">
            <div className="bg-white p-6 md:p-8 space-y-8">
              {/* Enhanced Product Basic Info Section */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-50 via-lime-50 to-emerald-50 rounded-2xl -m-2 opacity-50 animate-pulse"></div>
                <div className="relative border-b border-emerald-100 pb-6">
                  <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
                    <div className="w-3 h-10 bg-gradient-to-b from-emerald-500 to-lime-500 rounded-full animate-pulse"></div>
                    <span className="bg-gradient-to-r from-emerald-600 to-lime-600 bg-clip-text text-transparent">Medicine Information</span>
                    <div className="ml-auto">
                      <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full animate-pulse">
                        Required Fields *
                      </span>
                    </div>
                  </h2>
                  <p className="text-gray-600 text-sm mt-2">Fill in all the required information about the farm medicine</p>
                </div>
              </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Enhanced Medicine ID */}
              <div className="group">
                <label className="block text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-xl flex items-center justify-center text-emerald-600 shadow-md group-hover:scale-110 transition-transform duration-200">
                    <span className="text-xl">🆔</span>
                  </div>
                  <span className="bg-gradient-to-r from-emerald-600 to-lime-600 bg-clip-text text-transparent">Medicine ID</span>
                  <span className="text-red-500 animate-pulse">*</span>
                </label>
                <div className="relative">
                  <input
                    name="medicineId"
                    value={formData.medicineId}
                    onChange={onHandleChange}
                    placeholder="e.g., MED001"
                    className={`w-full px-5 py-4 rounded-xl border-2 ${errorForm.medicineId ? 'border-red-400 bg-red-50 animate-pulse' : 'border-gray-200 bg-white'} focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all duration-300 text-gray-800 font-medium placeholder-gray-400 hover:border-emerald-300 hover:shadow-lg`}
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <span className="text-emerald-400 text-xl opacity-50">💊</span>
                  </div>
                  {errorForm.medicineId && <p className="text-red-500 text-sm mt-2 flex items-center gap-1 animate-bounce"><span>⚠️</span> {errorForm.medicineId}</p>}
                </div>
              </div>

              {/* Enhanced Medicine Name */}
              <div className="group">
                <label className="block text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-xl flex items-center justify-center text-emerald-600 shadow-md group-hover:scale-110 transition-transform duration-200">
                    <span className="text-xl">💊</span>
                  </div>
                  <span className="bg-gradient-to-r from-emerald-600 to-lime-600 bg-clip-text text-transparent">Medicine Name</span>
                  <span className="text-red-500 animate-pulse">*</span>
                </label>
                <div className="relative">
                  <input
                    name="medicineName"
                    value={formData.medicineName}
                    onChange={onHandleChange}
                    placeholder="e.g., Cotton Shield"
                    className={`w-full px-5 py-4 rounded-xl border-2 ${errorForm.medicineName ? 'border-red-400 bg-red-50 animate-pulse' : 'border-gray-200 bg-white'} focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all duration-300 text-gray-800 font-medium placeholder-gray-400 hover:border-emerald-300 hover:shadow-lg`}
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <span className="text-emerald-400 text-xl opacity-50">🌿</span>
                  </div>
                  {errorForm.medicineName && <p className="text-red-500 text-sm mt-2 flex items-center gap-1 animate-bounce"><span>⚠️</span> {errorForm.medicineName}</p>}
                </div>
              </div>

              {/* Enhanced Brand Name */}
              <div className="group">
                <label className="block text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center text-blue-600 shadow-md group-hover:scale-110 transition-transform duration-200">
                    <span className="text-xl">🏷️</span>
                  </div>
                  <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Brand Name</span>
                  <span className="text-red-500 animate-pulse">*</span>
                </label>
                <div className="relative">
                  <input
                    name="brandName"
                    value={formData.brandName}
                    onChange={onHandleChange}
                    placeholder="e.g., AgriCare"
                    className={`w-full px-5 py-4 rounded-xl border-2 ${errorForm.brandName ? 'border-red-400 bg-red-50 animate-pulse' : 'border-gray-200 bg-white'} focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-300 text-gray-800 font-medium placeholder-gray-400 hover:border-blue-300 hover:shadow-lg`}
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <span className="text-blue-400 text-xl opacity-50">🏢</span>
                  </div>
                  {errorForm.brandName && <p className="text-red-500 text-sm mt-2 flex items-center gap-1 animate-bounce"><span>⚠️</span> {errorForm.brandName}</p>}
                </div>
              </div>

              {/* Enhanced Chemical Name */}
              <div className="group">
                <label className="block text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl flex items-center justify-center text-purple-600 shadow-md group-hover:scale-110 transition-transform duration-200">
                    <span className="text-xl">🧪</span>
                  </div>
                  <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Chemical Name</span>
                  <span className="text-red-500 animate-pulse">*</span>
                </label>
                <div className="relative">
                  <input
                    name="chemicalName"
                    value={formData.chemicalName}
                    onChange={onHandleChange}
                    placeholder="e.g., Glyphosate"
                    className={`w-full px-5 py-4 rounded-xl border-2 ${errorForm.chemicalName ? 'border-red-400 bg-red-50 animate-pulse' : 'border-gray-200 bg-white'} focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 transition-all duration-300 text-gray-800 font-medium placeholder-gray-400 hover:border-purple-300 hover:shadow-lg`}
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <span className="text-purple-400 text-xl opacity-50">⚗️</span>
                  </div>
                  {errorForm.chemicalName && <p className="text-red-500 text-sm mt-2 flex items-center gap-1 animate-bounce"><span>⚠️</span> {errorForm.chemicalName}</p>}
                </div>
              </div>

              {/* Enhanced Category */}
              <div className="group">
                <label className="block text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-100 to-orange-200 rounded-xl flex items-center justify-center text-orange-600 shadow-md group-hover:scale-110 transition-transform duration-200">
                    <span className="text-xl">📂</span>
                  </div>
                  <span className="bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">Category</span>
                  <span className="text-red-500 animate-pulse">*</span>
                </label>
                <div className="relative">
                  <select
                    name="category"
                    value={formData.category}
                    onChange={onHandleChange}
                    className={`w-full px-5 py-4 rounded-xl border-2 ${errorForm.category ? 'border-red-400 bg-red-50 animate-pulse' : 'border-gray-200 bg-white'} focus:outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 transition-all duration-300 text-gray-800 font-medium bg-white cursor-pointer hover:border-orange-300 hover:shadow-lg appearance-none`}
                  >
                    <option value="">Select Category</option>
                    {categoryList.map((c, i) => (
                      <option key={i} value={c}>{c}</option>
                    ))}
                  </select>
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                    <span className="text-orange-400 text-xl opacity-50">🏷️</span>
                  </div>
                  {errorForm.category && <p className="text-red-500 text-sm mt-2 flex items-center gap-1 animate-bounce"><span>⚠️</span> {errorForm.category}</p>}
                </div>
              </div>

              {/* Enhanced Disease Name */}
              <div className="group">
                <label className="block text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-red-100 to-red-200 rounded-xl flex items-center justify-center text-red-600 shadow-md group-hover:scale-110 transition-transform duration-200">
                    <span className="text-xl">🦠</span>
                  </div>
                  <span className="bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">Disease/Pest Name</span>
                  <span className="text-red-500 animate-pulse">*</span>
                </label>
                <div className="relative">
                  <input
                    name="diseaseName"
                    value={formData.diseaseName}
                    onChange={onHandleChange}
                    placeholder="e.g., Weed Control, Aphids"
                    className={`w-full px-5 py-4 rounded-xl border-2 ${errorForm.diseaseName ? 'border-red-400 bg-red-50 animate-pulse' : 'border-gray-200 bg-white'} focus:outline-none focus:border-red-500 focus:ring-4 focus:ring-red-500/10 transition-all duration-300 text-gray-800 font-medium placeholder-gray-400 hover:border-red-300 hover:shadow-lg`}
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <span className="text-red-400 text-xl opacity-50">🐛</span>
                  </div>
                  {errorForm.diseaseName && <p className="text-red-500 text-sm mt-2 flex items-center gap-1 animate-bounce"><span>⚠️</span> {errorForm.diseaseName}</p>}
                </div>
              </div>

              {/* Enhanced Dosage Per Acre */}
              <div className="group">
                <label className="block text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-xl flex items-center justify-center text-yellow-600 shadow-md group-hover:scale-110 transition-transform duration-200">
                    <span className="text-xl">⚖️</span>
                  </div>
                  <span className="bg-gradient-to-r from-yellow-600 to-amber-600 bg-clip-text text-transparent">Dosage Per Acre</span>
                  <span className="text-red-500 animate-pulse">*</span>
                </label>
                <div className="relative">
                  <input
                    name="dosagePerAcre"
                    value={formData.dosagePerAcre}
                    onChange={onHandleChange}
                    placeholder="e.g., 500ml"
                    className={`w-full px-5 py-4 rounded-xl border-2 ${errorForm.dosagePerAcre ? 'border-red-400 bg-red-50 animate-pulse' : 'border-gray-200 bg-white'} focus:outline-none focus:border-yellow-500 focus:ring-4 focus:ring-yellow-500/10 transition-all duration-300 text-gray-800 font-medium placeholder-gray-400 hover:border-yellow-300 hover:shadow-lg`}
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <span className="text-yellow-400 text-xl opacity-50">📏</span>
                  </div>
                  {errorForm.dosagePerAcre && <p className="text-red-500 text-sm mt-2 flex items-center gap-1 animate-bounce"><span>⚠️</span> {errorForm.dosagePerAcre}</p>}
                </div>
              </div>

              {/* Enhanced Mixing Ratio */}
              <div className="group">
                <label className="block text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-cyan-100 to-cyan-200 rounded-xl flex items-center justify-center text-cyan-600 shadow-md group-hover:scale-110 transition-transform duration-200">
                    <span className="text-xl">🔄</span>
                  </div>
                  <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">Mixing Ratio</span>
                  <span className="text-red-500 animate-pulse">*</span>
                </label>
                <div className="relative">
                  <input
                    name="mixingRatio"
                    value={formData.mixingRatio}
                    onChange={onHandleChange}
                    placeholder="e.g., 20ml in 15L water"
                    className={`w-full px-5 py-4 rounded-xl border-2 ${errorForm.mixingRatio ? 'border-red-400 bg-red-50 animate-pulse' : 'border-gray-200 bg-white'} focus:outline-none focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/10 transition-all duration-300 text-gray-800 font-medium placeholder-gray-400 hover:border-cyan-300 hover:shadow-lg`}
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <span className="text-cyan-400 text-xl opacity-50">💧</span>
                  </div>
                  {errorForm.mixingRatio && <p className="text-red-500 text-sm mt-2 flex items-center gap-1 animate-bounce"><span>⚠️</span> {errorForm.mixingRatio}</p>}
                </div>
              </div>

              {/* Enhanced Usage Method */}
              <div className="group">
                <label className="block text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-100 to-indigo-200 rounded-xl flex items-center justify-center text-indigo-600 shadow-md group-hover:scale-110 transition-transform duration-200">
                    <span className="text-xl">🚿</span>
                  </div>
                  <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Usage Method</span>
                  <span className="text-red-500 animate-pulse">*</span>
                </label>
                <div className="relative">
                  <select
                    name="usageMethod"
                    value={formData.usageMethod}
                    onChange={onHandleChange}
                    className={`w-full px-5 py-4 rounded-xl border-2 ${errorForm.usageMethod ? 'border-red-400 bg-red-50 animate-pulse' : 'border-gray-200 bg-white'} focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all duration-300 text-gray-800 font-medium bg-white cursor-pointer hover:border-indigo-300 hover:shadow-lg appearance-none`}
                  >
                    <option value="">Select Usage Method</option>
                    {usageMethodList.map((method, i) => (
                      <option key={i} value={method}>{method}</option>
                    ))}
                  </select>
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                    <span className="text-indigo-400 text-xl opacity-50">🌊</span>
                  </div>
                  {errorForm.usageMethod && <p className="text-red-500 text-sm mt-2 flex items-center gap-1 animate-bounce"><span>⚠️</span> {errorForm.usageMethod}</p>}
                </div>
              </div>

              {/* Enhanced Price */}
              <div className="group">
                <label className="block text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-100 to-green-200 rounded-xl flex items-center justify-center text-green-600 shadow-md group-hover:scale-110 transition-transform duration-200">
                    <span className="text-xl">💰</span>
                  </div>
                  <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">Price (₹)</span>
                  <span className="text-red-500 animate-pulse">*</span>
                </label>
                <div className="relative">
                  <input
                    type="number"
                    name="productPrice"
                    value={formData.productPrice}
                    onChange={onHandleChange}
                    placeholder="e.g., 150"
                    className={`w-full px-5 py-4 rounded-xl border-2 ${errorForm.productPrice ? 'border-red-400 bg-red-50 animate-pulse' : 'border-gray-200 bg-white'} focus:outline-none focus:border-green-500 focus:ring-4 focus:ring-green-500/10 transition-all duration-300 text-gray-800 font-medium placeholder-gray-400 hover:border-green-300 hover:shadow-lg`}
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <span className="text-green-400 text-xl opacity-50">💵</span>
                  </div>
                  {errorForm.productPrice && <p className="text-red-500 text-sm mt-2 flex items-center gap-1 animate-bounce"><span>⚠️</span> {errorForm.productPrice}</p>}
                </div>
              </div>

              {/* Enhanced Quantity */}
              <div className="group">
                <label className="block text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-pink-100 to-pink-200 rounded-xl flex items-center justify-center text-pink-600 shadow-md group-hover:scale-110 transition-transform duration-200">
                    <span className="text-xl">📦</span>
                  </div>
                  <span className="bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">Stock Quantity</span>
                  <span className="text-red-500 animate-pulse">*</span>
                </label>
                <div className="relative">
                  <input
                    type="number"
                    name="productQuantity"
                    value={formData.productQuantity}
                    onChange={onHandleChange}
                    placeholder="e.g., 100"
                    className={`w-full px-5 py-4 rounded-xl border-2 ${errorForm.productQuantity ? 'border-red-400 bg-red-50 animate-pulse' : 'border-gray-200 bg-white'} focus:outline-none focus:border-pink-500 focus:ring-4 focus:ring-pink-500/10 transition-all duration-300 text-gray-800 font-medium placeholder-gray-400 hover:border-pink-300 hover:shadow-lg`}
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <span className="text-pink-400 text-xl opacity-50">📊</span>
                  </div>
                  {errorForm.productQuantity && <p className="text-red-500 text-sm mt-2 flex items-center gap-1 animate-bounce"><span>⚠️</span> {errorForm.productQuantity}</p>}
                </div>
              </div>

              {/* Enhanced Supplier Name */}
              <div className="group">
                <label className="block text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-teal-100 to-teal-200 rounded-xl flex items-center justify-center text-teal-600 shadow-md group-hover:scale-110 transition-transform duration-200">
                    <span className="text-xl">🏭</span>
                  </div>
                  <span className="bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">Supplier Name</span>
                  <span className="text-red-500 animate-pulse">*</span>
                </label>
                <div className="relative">
                  <input
                    name="supplierName"
                    value={formData.supplierName}
                    onChange={onHandleChange}
                    placeholder="e.g., AgriCare Solutions"
                    className={`w-full px-5 py-4 rounded-xl border-2 ${errorForm.supplierName ? 'border-red-400 bg-red-50 animate-pulse' : 'border-gray-200 bg-white'} focus:outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 transition-all duration-300 text-gray-800 font-medium placeholder-gray-400 hover:border-teal-300 hover:shadow-lg`}
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <span className="text-teal-400 text-xl opacity-50">🏢</span>
                  </div>
                  {errorForm.supplierName && <p className="text-red-500 text-sm mt-2 flex items-center gap-1 animate-bounce"><span>⚠️</span> {errorForm.supplierName}</p>}
                </div>
              </div>

              {/* Enhanced Reorder Level */}
              <div className="group">
                <label className="block text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-amber-100 to-amber-200 rounded-xl flex items-center justify-center text-amber-600 shadow-md group-hover:scale-110 transition-transform duration-200">
                    <span className="text-xl">📊</span>
                  </div>
                  <span className="bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">Reorder Level</span>
                  <span className="text-red-500 animate-pulse">*</span>
                </label>
                <div className="relative">
                  <input
                    type="number"
                    name="reorderLevel"
                    value={formData.reorderLevel}
                    onChange={onHandleChange}
                    placeholder="e.g., 20"
                    className={`w-full px-5 py-4 rounded-xl border-2 ${errorForm.reorderLevel ? 'border-red-400 bg-red-50 animate-pulse' : 'border-gray-200 bg-white'} focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 transition-all duration-300 text-gray-800 font-medium placeholder-gray-400 hover:border-amber-300 hover:shadow-lg`}
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <span className="text-amber-400 text-xl opacity-50">📈</span>
                  </div>
                  {errorForm.reorderLevel && <p className="text-red-500 text-sm mt-2 flex items-center gap-1 animate-bounce"><span>⚠️</span> {errorForm.reorderLevel}</p>}
                </div>
              </div>
            </div>

            {/* Enhanced Suitable Crops - Full Width */}
            <div className="group">
              <label className="block text-sm font-bold text-gray-800 mb-4 flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-br from-lime-100 to-lime-200 rounded-xl flex items-center justify-center text-lime-600 shadow-md group-hover:scale-110 transition-transform duration-200">
                  <span className="text-xl">🌾</span>
                </div>
                <span className="bg-gradient-to-r from-lime-600 to-green-600 bg-clip-text text-transparent">Suitable Crops</span>
                <span className="text-red-500 animate-pulse">*</span>
              </label>
              <div className="flex flex-wrap gap-3 p-6 bg-gradient-to-r from-lime-50 to-green-50 rounded-xl border-2 border-lime-200 shadow-lg">
                {cropList.map((crop, i) => (
                  <label key={i} className="inline-flex items-center gap-3 px-4 py-3 rounded-xl bg-white border-2 border-gray-200 cursor-pointer hover:border-lime-400 hover:bg-lime-50 hover:shadow-lg transition-all duration-300 shadow-md group">
                    <input
                      type="checkbox"
                      value={crop}
                      checked={formData.suitableCrop.includes(crop)}
                      onChange={onCropChange}
                      className="w-5 h-5 rounded border-gray-300 text-lime-600 focus:ring-lime-500 focus:ring-2"
                    />
                    <span className="text-sm font-semibold text-gray-700 group-hover:text-lime-700">{crop}</span>
                  </label>
                ))}
              </div>
              {errorForm.suitableCrop && <p className="text-red-500 text-sm mt-2 flex items-center gap-1 animate-bounce"><span>⚠️</span> {errorForm.suitableCrop}</p>}
            </div>

            {/* Enhanced Description - Full Width */}
            <div className="group">
              <label className="block text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center text-gray-600 shadow-md group-hover:scale-110 transition-transform duration-200">
                  <span className="text-xl">📝</span>
                </div>
                <span className="bg-gradient-to-r from-gray-600 to-slate-600 bg-clip-text text-transparent">Medicine Description</span>
                <span className="text-red-500 animate-pulse">*</span>
              </label>
              <div className="relative">
                <textarea
                  name="productDescription"
                  value={formData.productDescription}
                  onChange={onHandleChange}
                  rows={4}
                  placeholder="Enter detailed description of the medicine, its uses, benefits, and precautions..."
                  className={`w-full px-5 py-4 rounded-xl border-2 ${errorForm.productDescription ? 'border-red-400 bg-red-50 animate-pulse' : 'border-gray-200 bg-white'} focus:outline-none focus:border-gray-500 focus:ring-4 focus:ring-gray-500/10 transition-all duration-300 text-gray-800 font-medium placeholder-gray-400 resize-none hover:border-gray-300 hover:shadow-lg`}
                />
                <div className="absolute right-3 top-3">
                  <span className="text-gray-400 text-xl opacity-50">📄</span>
                </div>
                {errorForm.productDescription && <p className="text-red-500 text-sm mt-2 flex items-center gap-1 animate-bounce"><span>⚠️</span> {errorForm.productDescription}</p>}
              </div>
            </div>

            {/* Enhanced Stock Status - Full Width */}
            <div className="group">
              <label className="block text-sm font-bold text-gray-800 mb-4 flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-br from-rose-100 to-rose-200 rounded-xl flex items-center justify-center text-rose-600 shadow-md group-hover:scale-110 transition-transform duration-200">
                  <span className="text-xl">📦</span>
                </div>
                <span className="bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">Stock Status</span>
                <span className="text-red-500 animate-pulse">*</span>
              </label>
              <div className="flex flex-wrap gap-4 p-6 bg-gradient-to-r from-rose-50 to-pink-50 rounded-xl border-2 border-rose-200 shadow-lg">
                {stockList.map((s, i) => (
                  <label key={i} className="inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-white border-2 border-gray-200 cursor-pointer hover:border-rose-400 hover:bg-rose-50 hover:shadow-lg transition-all duration-300 shadow-md group">
                    <input
                      type="radio"
                      name="stockStatus"
                      value={s}
                      checked={formData.stockStatus === s}
                      onChange={onHandleChange}
                      className="w-5 h-5 border-gray-300 text-rose-600 focus:ring-rose-500 focus:ring-2"
                    />
                    <span className="text-sm font-semibold text-gray-700 group-hover:text-rose-700">{s}</span>
                  </label>
                ))}
              </div>
              {errorForm.stockStatus && <p className="text-red-500 text-sm mt-2 flex items-center gap-1 animate-bounce"><span>⚠️</span> {errorForm.stockStatus}</p>}
            </div>
          </div>

          {/* Enhanced Form Actions */}
          <div className="bg-gradient-to-r from-emerald-50 via-lime-50 to-emerald-50 px-6 py-6 md:px-8 border-t-2 border-emerald-200">
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-emerald-600 via-lime-500 to-emerald-600 text-white font-bold py-5 rounded-xl shadow-xl hover:shadow-2xl hover:from-emerald-700 hover:via-lime-600 hover:to-emerald-700 focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-emerald-500 transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-3 text-lg animate-pulse"
            >
              <span className="text-2xl animate-bounce">➕</span>
              <span className="bg-gradient-to-r from-white to-emerald-100 bg-clip-text text-transparent">Add Farm Medicine</span>
              <span className="text-2xl animate-spin">🌿</span>
            </button>
            <div className="flex justify-center gap-4 mt-4">
              <div className="flex items-center gap-2 px-3 py-1 bg-emerald-100 rounded-full text-emerald-700 text-xs font-medium">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                Save Medicine
              </div>
              <div className="flex items-center gap-2 px-3 py-1 bg-lime-100 rounded-full text-lime-700 text-xs font-medium">
                <span className="w-2 h-2 bg-lime-500 rounded-full animate-pulse"></span>
                Update Inventory
              </div>
              <div className="flex items-center gap-2 px-3 py-1 bg-amber-100 rounded-full text-amber-700 text-xs font-medium">
                <span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></span>
                Validate Fields
              </div>
            </div>
          </div>
        </div>
      </form>
      </div>
    </div>
  );
}