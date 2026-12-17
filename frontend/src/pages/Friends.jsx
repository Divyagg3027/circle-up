
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Friends() {
    const [friends, setFriends] = useState([]);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then(response => response.json())
            .then(data => {
                setFriends(data);
                setLoading(false);
            })
            .catch(error => {
                console.log("Error:", error);
                setLoading(false);
            });
    }, []);

    return (
        <div>
            <button onClick={() => navigate("/dashboard")}>
                Back to Dashboard
            </button>

            <h1>My Friends</h1>
            <p>Stay connected with your friends on CircleUp!</p>

            {loading ? (
                <p>Loading friends...</p>
            ) : (
                friends.map((friend) => (
                    <div key={friend.id}>
                        <h3>{friend.name}</h3>
                        <p>Email: {friend.email}</p>
                        <p>City: {friend.address.city}</p>
                    </div>
                ))
            )}
        </div>
    );
}

export default Friends;
