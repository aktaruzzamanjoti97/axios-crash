export default function Posts({ posts, onDeletePost, onEditClick }) {
	if (!posts || posts.length === 0) {
		return (
			<div>
				<h2>All Posts</h2>
				<div>No posts available</div>
			</div>
		);
	}

	return (
		<div>
			<h2>All Posts</h2>
			<div>
				<ul>
					{posts.map((post) => (
						<li key={post.id}>
							<span>{post.id}</span>
							<span>{post.title}</span>
							<div>
								<span
									onClick={() => onDeletePost(post.id)}
									style={{ cursor: 'pointer', marginLeft: '10px' }}
								>
									❌
								</span>
								<span
									onClick={() => onEditClick(post)}
									style={{ cursor: 'pointer', marginLeft: '5px' }}
								>
									✏️
								</span>
							</div>
						</li>
					))}
				</ul>
			</div>
		</div>
	);
}
