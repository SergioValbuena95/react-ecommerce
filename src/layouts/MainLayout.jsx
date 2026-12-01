import { Outlet } from "react-router-dom";

const MainLayout = () =>{
	return (
		<div className="min-h-screen flex flex-col">
			<header className="bg-white border-b p-4 sticky top-0">
				<h1 className="text-xl font-bold">Dummy Ecommerce</h1>
			</header>

			<main className="flex-1">
				{/* Outlet to render any matched child component */}
				<Outlet />
			</main>

			<footer className="bg-slate-900 text-white p-4 text-center">
				<p>2026 Dummy Ecommerce</p>
			</footer>
		</div>
	)
};

export default MainLayout;