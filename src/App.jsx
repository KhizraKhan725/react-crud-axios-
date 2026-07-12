import { useEffect, useState } from "react";
import { getPost, createPost, updatePost, deletePost } from "./api/postapi";

const App = () => {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [editId, setEditId] = useState(null);

  // READ - fetch posts on load
  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = () => {
    getPost()
      .then((res) => {
        setPosts(res.data.slice(0, 10)); // sirf 10 posts (poora data bohot bada hai)
      })
      .catch((err) => console.log(err));
  };

  // CREATE - naya post add karo
  const handleCreate = () => {
    if (!title || !body) return;

    createPost({ title, body })
      .then((res) => {
        console.log("Created:", res.data);
        setPosts([res.data, ...posts]); // naya post list ke upar add karo
        setTitle("");
        setBody("");
      })
      .catch((err) => console.log(err));
  };

  // UPDATE - existing post update karo
  const handleUpdate = () => {
    if (!editId) return;

    updatePost(editId, { title, body })
      .then((res) => {
        console.log("Updated:", res.data);
        setPosts(
          posts.map((post) =>
            post.id === editId ? { ...post, title, body } : post
          )
        );
        setTitle("");
        setBody("");
        setEditId(null);
      })
      .catch((err) => console.log(err));
  };

  // DELETE - post delete karo
  const handleDelete = (id) => {
    deletePost(id)
      .then(() => {
        console.log("Deleted post id:", id);
        setPosts(posts.filter((post) => post.id !== id));
      })
      .catch((err) => console.log(err));
  };

  // Edit button click hone pe form fill karo
  const handleEditClick = (post) => {
    setEditId(post.id);
    setTitle(post.title);
    setBody(post.body);
  };

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "20px" }}>
      <h1>React CRUD with Axios</h1>

      {/* CREATE / UPDATE FORM */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ display: "block", marginBottom: "10px", width: "100%" }}
        />
        <textarea
          placeholder="Body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          style={{ display: "block", marginBottom: "10px", width: "100%" }}
        />

        {editId ? (
          <button onClick={handleUpdate}>Update Post</button>
        ) : (
          <button onClick={handleCreate}>Add Post</button>
        )}
      </div>

      {/* POSTS LIST */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {posts.map((post) => (
          <li
            key={post.id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              marginBottom: "10px",
            }}
          >
            <h3>{post.title}</h3>
            <p>{post.body}</p>
            <button onClick={() => handleEditClick(post)}>Edit</button>
            <button
              onClick={() => handleDelete(post.id)}
              style={{ marginLeft: "10px" }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
