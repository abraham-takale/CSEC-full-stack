import { useState } from "react";
import { useNavigate } from "react-router-dom";

function NewPost({ onAddPost }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = {};
    if (title.trim().length < 3)
      newErrors.title = "Title needs at least 3 characters";
    if (body.trim().length < 10)
      newErrors.body = "Body needs at least 10 characters";
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    onAddPost({ id: Date.now(), title: title.trim(), body: body.trim() });
    navigate("/");
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h1>New Post</h1>

      <label htmlFor="title">Title</label>
      <input
        id="title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      {errors.title && <p className="error">{errors.title}</p>}

      <label htmlFor="body">Body</label>
      <textarea
        id="body"
        rows="5"
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />
      {errors.body && <p className="error">{errors.body}</p>}

      <button type="submit">Publish</button>
    </form>
  );
}

export default NewPost;
