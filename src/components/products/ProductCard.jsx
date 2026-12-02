const ProductCard = ({ product }) => {
    return (
        <article className="bg-white rounded-lg shadow-sm border border-slate-100 p-4 hover:shadow-md transition-shadow">
            <img
                src={product.thumbnail}
                alt={product.title}
                className="w-full h-40 object-contain"
            />

            <h2 className="font-semibold mt-3 text-slate-900">
                {product.title}
            </h2>

            <p className="text-blue-600 font-bold mt-2">
                ${product.price}
            </p>
        </article>
    )
};

export default ProductCard;