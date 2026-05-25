import { transformComment } from '../transformers';

// const ALL_COMMENTS_URL = 'http://localhost:3005/comments';
// const POST_COMMENTS_URL = 'http://localhost:3005/comments?post_id=';

// export const getComments = async (postId) => {
// 	const url = postId === undefined ? ALL_COMMENTS_URL : POST_COMMENTS_URL + postId;

// 	return fetch(url)
// 		.then((loadedComments) => loadedComments.json())
// 		.then((loadedComments) => loadedComments.map(transformComment));
// };

export const getComments = async (postId) => {
	const comments = await fetch('http://localhost:3005/comments')
		.then((loadedComments) => loadedComments.json())
		.then((loadedComments) => loadedComments.map(transformComment));

	if (postId === undefined) {
		return comments;
	}

	return comments.filter((comment) => comment.postId === postId);
};
