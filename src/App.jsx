import { useEffect, useState } from 'react';
import './App.css';
import api from './api/api';
import AddPost from './components/AddPost';
import EditPost from './components/EditPost';
import Posts from './components/Posts';

function App() {
	const [posts, setPosts] = useState([]);
	const [post, setPost] = useState(null);
	const [error, setError] = useState(null);

	const handleAddPost = async (newPost) => {
		try {
			const finalPost = {
				title: newPost.title,
				body: newPost.body || 'Default body content', // Add default body if not provided
				userId: 1, // Required field by the API
			};

			const response = await api.post('/posts/add', finalPost);
			console.log(response.data);

			setPosts([...posts, response.data]);
		} catch (err) {
			setError(err.message);
		}
	};

	const handleDeletePost = async (postId) => {
		if (confirm('Are you sure you want to delete the post?')) {
			try {
				await api.delete(`/posts/${postId}`);
				const newPosts = posts.filter((post) => post.id !== postId);
				setPosts(newPosts);
			} catch (err) {
				setError(err.message);
			}
		} else {
			console.log('You chose not to delete the post!');
		}
	};

	const handleEditPost = async (updatedPost) => {
		try {
			const response = await api.patch(
				`/posts/${updatedPost.id}`,
				updatedPost
			);

			const updatedPosts = posts.map((post) =>
				post.id === response.data.id ? response.data : post
			);

			setPosts(updatedPosts);
		} catch (err) {
			setError(err.message);
		}
	};

	useEffect(() => {
		const fetchPosts = async () => {
			try {
				const response = await api.get('/posts');
				console.log(response);

				if (response && response.data && response.data.posts) {
					setPosts(response.data.posts);
				}
			} catch (err) {
				setError(err.message);
			}
		};

		fetchPosts();
	}, []);

	return (
		<>
			<div>
				<div>
					<h1>API Request with Axios</h1>
					<hr />

					<div>
						<Posts
							posts={posts}
							onDeletePost={handleDeletePost}
							onEditClick={setPost}
						/>

						<hr />

						{!post ? (
							<AddPost onAddPost={handleAddPost} />
						) : (
							<EditPost post={post} onEditPost={handleEditPost} />
						)}

						{error && (
							<>
								<hr />
								<div className='error'>{error}</div>
							</>
						)}
					</div>
				</div>
			</div>
		</>
	);
}

export default App;
