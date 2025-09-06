import { useState } from "react";
import TodoList from "./TodoList";
import "./LandingPage.css";

export default function LandingPage() {
    const [showTodos, setShowTodos] = useState(false);

    return (
        <div className="landing">
            {/* Hero Section */}
            <div className="hero">
                <h1 className="hero-title">Stay Organized, Stay Productive </h1>
                <p className="hero-subtitle">
                    Manage your daily tasks efficiently with a clean, minimal, and
                    powerful Todo App.
                </p>
                {!showTodos && (
                    <button
                        className="cta-button"
                        onClick={() => setShowTodos(true)}
                    >
                        Get Started
                    </button>
                )}
            </div>

            {/* Features OR Todo Section */}
            {!showTodos ? (
                <div className="features">
                    <div className="feature-card">
                        <h3>📋 Easy Task Management</h3>
                        <p>Add, update, or delete tasks in just a click.</p>
                    </div>
                    <div className="feature-card">
                        <h3>🎯 Stay Organized</h3>
                        <p>Mark tasks as done and track your progress effortlessly.</p>
                    </div>
                    <div className="feature-card">
                        <h3>⚡ Fast & Simple</h3>
                        <p>No distractions, just focus on your productivity.</p>
                    </div>
                </div>
            ) : (
                <div className="todo-section">
                    <h2>Manage Your Tasks</h2>
                    <TodoList />
                </div>
            )}

            {/* Footer */}
            <div className="footer">
                <p>Built with ❤️ using React</p>
            </div>
        </div>
    );
}
