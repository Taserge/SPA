import { transformComment } from '../transformers';

// export const getComments = (postId) =>
// 	fetch(`http://localhost:3005/comments?post_id=${postId}`)
// 		.then((loadedComments) => loadedComments.json())
// 		.then((loadedComments) => loadedComments.map(transformComment));

export const getComments = async (postId) => {
	const comments = await fetch('http://localhost:3005/comments')
		.then((loadedComments) => loadedComments.json())
		.then((loadedComments) => loadedComments.map(transformComment));

	return comments.filter((comment) => comment.postId === postId);
};
