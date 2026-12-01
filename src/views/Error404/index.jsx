import { useRouteError } from 'react-router-dom';
const Error404 = () => {
	const error = useRouteError();
	console.log("🚀 ~ Error404 ~ error:", error)
	return (
		<div>
			<h3>Ops!</h3>
			<p>No hemos encontrado la ruta que buscas</p>
			<p>{error.message || error.data}</p>
		</div>
	);
};

export default Error404;