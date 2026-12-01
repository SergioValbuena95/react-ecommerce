import { Outlet } from 'react-router-dom';

const AuthLayout = () => {
	return (
		<main className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
			<div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
				<div className="text-center mb-8">
					<h1 className="text-2xl font-bold text-slate-900">
						Dummy Ecommerce
					</h1>
					<p className="text-slate-500 mt-2">
						Welcome back!
					</p>
				</div>
				<Outlet />
			</div>
		</main>
	);
};

export default AuthLayout;