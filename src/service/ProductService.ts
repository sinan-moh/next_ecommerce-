// src/service/ProductService.ts

import { ServiceBase } from "./ServiceBase";
import { Product } from "../type/productType";

export class ProductService extends ServiceBase {

  static getProducts = async (): Promise<Product[]> => {
    try {
      const res = await fetch(this.getapiUrl("products"), {
        next: { revalidate: 3600 },
      });
      if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
      const data: Product[] = await res.json();
      return data;
    } catch (error) {
      console.error("getProducts failed:", error);
      return [];
    }
  };

  static getProductById = async (id: number): Promise<Product | null> => {
    try {
      // ✅ Guard — if id is NaN or 0, don't even fetch
      if (!id || isNaN(id)) {
        console.error("getProductById: invalid id →", id);
        return null;
      }

      const url = this.getapiUrl(`products/${id}`)
      console.log("Fetching product URL:", url) // check terminal for this

      const res = await fetch(url, {
        next: { revalidate: 3600 },
      });

      if (!res.ok) throw new Error(`HTTP error: ${res.status}`);

      const data: Product = await res.json();
      return data;

    } catch (error) {
      console.error(`getProductById(${id}) failed:`, error);
      return null;
    }
  };

  static getCategories = async (): Promise<string[]> => {
    try {
      const res = await fetch(this.getapiUrl("products/categories"), {
        next: { revalidate: 86400 },
      });
      if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
      const data: string[] = await res.json();
      return data;
    } catch (error) {
      console.error("getCategories failed:", error);
      return [];
    }
  };

  static getProductsByCategory = async (category: string): Promise<Product[]> => {
    try {
      const res = await fetch(
        this.getapiUrl(`products/category/${encodeURIComponent(category)}`),
        { next: { revalidate: 3600 } }
      );
      if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
      const data: Product[] = await res.json();
      return data;
    } catch (error) {
      console.error(`getProductsByCategory(${category}) failed:`, error);
      return [];
    }
  };

  static getLimitedProducts = async (limit: number): Promise<Product[]> => {
    try {
      const res = await fetch(this.getapiUrl(`products?limit=${limit}`), {
        next: { revalidate: 3600 },
      });
      if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
      const data: Product[] = await res.json();
      return data;
    } catch (error) {
      console.error(`getLimitedProducts(${limit}) failed:`, error);
      return [];
    }
  };

}