import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts } from "./../features/posts/postSlice";

export default function Posts() {
    const { posts, isLoading, isError, error } = useSelector(
        (state) => state.posts
    );
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchPosts());
    }, [dispatch]);

    let content;
    if (isLoading) {
        content = <p>Loading...</p>;
    }
    if (!isLoading && isError) {
        content = <p>{error}</p>;
    }
    if (!isLoading && !isError && posts?.length === 0) {
        content = <p>No posts found!</p>;
    }
    if (!isLoading && !isError && posts?.length > 0) {
        content = posts.map((post) => (
            <article key={post.id} className="post">
                <h3>{post.title}</h3>
                <p>{post.body}</p>
            </article>
        ));
    }

    return <div>{content}</div>;
}
