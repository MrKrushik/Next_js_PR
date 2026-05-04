export type formInventoryDataType = {
    id: number,
    medicineId: string,
    medicineName: string,
    brandName: string,
    chemicalName: string,
    category: string,
    suitableCrop: string[],
    diseaseName: string,
    dosagePerAcre: string,
    mixingRatio: string,
    usageMethod: string,
    productPrice: number,
    productQuantity: number,
    stockStatus: string,
    supplierName: string,
    reorderLevel: number,
    productDescription: string
}

export const categoryList = ["Herbicide", "Pesticide", "Fungicide", "Insecticide", "Growth Regulator", "Bio-pesticide"];
export const tagList = ["Essential", "Emergency", "Preventive", "Prescription", "Over-the-Counter"];
export const cropList = ["Cotton", "Wheat", "Rice", "Corn", "Soybean", "Sugarcane", "Vegetables", "Fruits"];
export const usageMethodList = ["Spray", "Soil Application", "Seed Treatment", "Foliar Spray", "Drench"];
export const stockList = ["In Stock", "Out of Stock", "Low Stock"];