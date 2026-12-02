import { useState, useCallback } from 'react';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';
import useProducts from '../hooks/useProducts'
import ProductGrid from '../components/products/ProductGrid';

const Home = () => {
	const [searchTerm, setSearchTerm] = useState('');
	const {
		products,
		loading,
		error,
		fetchProducts,
		refetch,
		fetchCategories
	} = useProducts();

	const handleInputSearch = (e) => {
		e.preventDefault();
		fetchProducts(searchTerm);
	}

	return (
		<div className="p-6">
			<h1 className="text-2xl font-bold mb-6">
				Products
			</h1>

			<form
				onSubmit={handleInputSearch}
				className="flex gap-2 mb-6"
			>
				<input
					type="text"
					value={searchTerm}
					onChange={(e) => setSearchTerm(e.target.value)}
					placeholder="Search products..."
					className="border border-slate-300 rounded-lg p-3 flex-1"
				/>

				<button
					type="submit"
					className="bg-blue-600 text-white px-5 rounded-lg"
				>
					Search
				</button>
			</form>


			{loading ? (
				<LoadingSpinner message="Loading products..." />
			) : error ? (
				<ErrorMessage message={error} onRetry={refetch} />
			) : products.length === 0 ? (
				<p className="text-center text-gray-500">
					No products found.
				</p>
			) : (
				<ProductGrid products={products} />
			)}
		</div>
	);
}

export default Home;