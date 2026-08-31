import { useState } from "react";
import api from "../api";

export default function CommentSection({ movieId, comments, onCommentAdded }) {

    const [text, setText] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const submitComment = async (e) => {
        e.preventDefault();
        if (!text.trim()) return;

        setIsLoading(true);
        setError("");
        try {
            const res = await api.post(`/comments/addComment/${movieId}`, { text });
            setText("");
            onCommentAdded(res.data.comment);
        } catch (err) {
            setError(err.response?.data?.message || "Failed to post comment");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div>
            <h5 className="mb-3">Comments ({comments.length})</h5>

            {comments.length === 0 && (
                <p className="text-muted small">No comments yet. Be the first to say something.</p>
            )}

            <ul className="list-group mb-3">
                {comments.map((comment) => (
                    <li className="list-group-item" key={comment._id}>
                        <div className="d-flex justify-content-between">
                            <strong className="small">{comment.authorEmail || "Anonymous"}</strong>
                            {comment.createdAt && (
                                <span className="text-muted small">
                                    {new Date(comment.createdAt).toLocaleDateString()}
                                </span>
                            )}
                        </div>
                        <p className="mb-0">{comment.text}</p>
                    </li>
                ))}
            </ul>

            <form className="d-flex gap-2" onSubmit={submitComment}>
                <input
                    className="form-control"
                    placeholder="Add a comment..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />
                <button className="btn btn-dark" disabled={isLoading}>
                    {isLoading ? "Posting..." : "Post"}
                </button>
            </form>

            {error && <p className="text-danger small mt-2">{error}</p>}
        </div>
    );
}
