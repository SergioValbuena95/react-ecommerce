import { Outlet, NavLink } from "react-router-dom";

const AdminLayout = () => {

	const navItems = [
		{ name: 'Dashboard', path: '/admin' },
		{ name: 'Products', path: '/admin/products' },
		{ name: 'Users', path: '/admin/users' },
		{ name: 'Posts', path: '/admin/post' },
		{ name: 'Todos', path: '/admin/todos' },
	]

	return (
		<div className="min-h-screen flex bg-slate-100">
			<aside className="w-64 bg-slate-900 text-white p-6">
				<h1 className="text-xl font-bold mb-8">Admin Panel</h1>

				<nav className="flex flex-col gap-2">
					{navItems.map((item) => (
						<NavLink
							key={item.path}
							to={item.path}
							end={item.path === '/admin'}
							className={({ isActive }) =>
								`p-3 rounded-lg transition-colors ${
									isActive
									? 'bg-blue-600 text-white'
									: 'text-slate-300 hover:bg-slate-800'
								}`
							}
						>
							{item.name}
						</NavLink>
					))}
				</nav>
			</aside>

			<div className="flex-1 flex flex-col">
				<header className="bg-white shadow-sm p-4">
					<h2 className="text-lg">Admin</h2>
				</header>
				<main className="flex-1 p-6">
					<Outlet />
				</main>
			</div>
		</div>
	)
};

export default AdminLayout;