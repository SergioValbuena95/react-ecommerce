const ErrorMessage = ({ message, onRetry }) => {
	return (
		<div className="flex flex-col items-center justify-center py-12 px-4">
			<h2 className="text-xl font-semibold text-red-600">
				Something went wrong
			</h2>

			<p className="text-slate-500 mt-2 text-center">
				{message}
			</p>

			{onRetry && (
				<button
					onClick={onRetry}
					className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition-colors"
				>
					Try again
				</button>
			)}
		</div>
	);
};

export default ErrorMessage;