import {
	createBrowserRouter,
	RouterProvider
} from 'react-router-dom';

// Layouts
import MainLayout from '../layouts/MainLayout';
import AdminLayout from '../layouts/AdminLayout';
import AuthLayout from '../layouts/AuthLayout';

// Views
import Home from '../views/Home';
import AdminDashboard from '../views/Admin/Dashboard';
import Login from '../views/Auth/Login';
import Error404 from '../views/Error404';


const router = createBrowserRouter([
	{
		path: '/',
		element: <MainLayout />,
		errorElement: <Error404 />,
		children: [
			{
				index: true, // it renders as the default child
				element: <Home />
			}
		]
	},
	{
		path: '/admin',
		element: <AdminLayout />,
		children: [
			{
				index: true,
				element: <AdminDashboard />
			}
		]
	},
	{
		path: '/login',
		element: <AuthLayout />,
		children: [
			{
				index: true,
				element: <Login />
			}
		]
	},
	{
		path: '*',
		element: <Error404 />
	}
]);

const AppRouter = () => <RouterProvider router={router} />;

export default AppRouter;

