import { useEffect, useState } from "react";
import { getProducts } from '../services/productService';

import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';

const Home = () => {
	const [products, setProducts] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		const fetchProducts = async () => {
			try {
				const data = await getProducts();
				if(data) setProducts(data.products);
			} catch (error) {
				setError(error.message);
			} finally {
				setLoading(false);
			}
		};
		fetchProducts();
	},[]);

	if(loading){
		return <LoadingSpinner message="Loading products..." />
	}

	if (error) {
		return (
			<ErrorMessage
				message={error}
				onRetry={fetchProducts}
			/>
		)
	}

	return (
		<div className="p-6">
			<h1 className="text-2xl font-bold mb-6">
				Products
			</h1>

			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
				{products.map((product) => (
					<div
						key={product.id}
						className="bg-white rounded-lg shadow p-4"
					>
						<img
							src={product.thumbnail}
							alt={product.title}
							className="w-full h-40 object-contain"
						/>

						<h2 className="font-semibold mt-3">
							{product.title}
						</h2>

						<p className="text-blue-600 font-bold mt-2">
							${product.price}
						</p>
					</div>
				))}
			</div>
		</div>
	);
}

export default Home;