import { apiRequest } from "./api";

export const getProducts = () => {
	return apiRequest('/products');
}

export const getProductsById = (id) => {
	return apiRequest(`/products/${id}`);
}

export const searchProducts = (query) => {
	return apiRequest(
		`/products/search?q=${encodeURIComponent(query)}`
	);
}