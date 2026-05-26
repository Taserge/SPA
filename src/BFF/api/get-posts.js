import { transformPost } from '../transformers';

// export const getPosts = (searchPhrase, page, limit) =>
// 	fetch(`http://localhost:3005/posts?_page=${page}&_per_page=${limit}`)
// 		.then((loadedPosts) => loadedPosts.json())
// 		.then((loadedPosts) => ({
// 			...loadedPosts,
// 			data: loadedPosts.data.map(transformPost),
// 		}));

export const getPosts = async (searchPhrase, page, limit) => {
	const loadedPosts = await fetch('http://localhost:3005/posts').then((loadedPosts) =>
		loadedPosts.json(),
	);

	const filteredPosts = loadedPosts.filter((post) =>
		post.title.toLowerCase().includes(searchPhrase.toLowerCase()),
	);

	const startIndex = (page - 1) * limit;
	const endIndex = startIndex + limit;

	const paginatedPosts = filteredPosts.slice(startIndex, endIndex);

	return {
		data: paginatedPosts.map(transformPost),
		pages: Math.ceil(filteredPosts.length / limit),
	};
};
