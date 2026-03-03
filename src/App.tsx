import { useState, useEffect } from "react";
 
interface Post {
    title: string;
    body: string;
    userId: number;
}
 
const Post = () => {
    const [posts, setPosts] = useState<Post[]>([]);
    const [createPost, setCreatePost] = useState({ title: "", body: "" , userId: 1 });
 
    const url = `https://jsonplaceholder.typicode.com/posts/`;
    const createPostUrl = `https://jsonplaceholder.typicode.com/posts`;
 
    function createPostHandler() {
        fetch(createPostUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },  
            body: JSON.stringify(createPost),
        })
            .then(response => response.json())
            .then(data => {
                console.log("Post created:", data);
                setPosts([data, ...posts]);
                setCreatePost({ title: "", body: "", userId: 1 });
            })
            .catch(error => {
                console.error("Error creating post:", error);
            });
    }
       
 
    useEffect(() => {
        const fetchPost = async () => {
            try {
                const result = await fetch(url).then(r => r.json());
                console.log("Fetched posts:", result);
                setPosts(result);
            } catch (error) {
                console.error("Error fetching posts:", error);
            }
        }
        fetchPost();
    }, [url])
    return (
        <div className="p-4">
        <input type="text" value={createPost.title} onChange={(e) => setCreatePost({ ...createPost, title: e.target.value })} placeholder="Title" className="border p-2 rounded mb-2 w-full" />
        <textarea value={createPost.body} onChange={(e) => setCreatePost({ ...createPost, body: e.target.value })} placeholder="Body" className="border p-2 rounded mb-2 w-full" />
        <button onClick={createPostHandler} className="bg-blue-500 text-white px-4 py-2 rounded">Create Post</button>
        <div className="mt-4">
          {posts.length > 0 ? (
            posts.map((post, index) => (
              <div key={index} className="border-l-4 border-blue-500 pl-4 mb-4 pb-4 bg-gray-50 p-3 rounded">
                <h2 className="font-bold text-lg">{post.title}</h2>
                <p className="text-gray-700">{post.body}</p>
              </div>
            ))
          ) : (
            <p>Loading posts...</p>
          )}
        </div>
      </div>
    )
}
 
export default Post;