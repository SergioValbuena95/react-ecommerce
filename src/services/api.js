const API_URL = 'https://dummyjson.com';

export const apiRequest = async (endpoint, options = {}) => {
	const response = await fetch(`${API_URL}${endpoint}`,{
		...options,
		headers: {
			'Content-Type': 'application/json',
			...options.headers,
		},
	});

	if(!response.ok){
		throw new Error(`HTTP Error: ${response.status}`)
	}

	return response.json();
}