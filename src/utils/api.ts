import { Product } from '../types';

const API_BASE_URL = 'https://fakestoreapi.com';

export const fetchProducts = async (limit?: number): Promise<Product[]> => {
  try {
    const url = limit ? `${API_BASE_URL}/products?limit=${limit}` : `${API_BASE_URL}/products`;
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
};

export const fetchProductById = async (id: number): Promise<Product> => {
  try {
    const response = await fetch(`${API_BASE_URL}/products/${id}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error fetching product ${id}:`, error);
    throw error;
  }
};