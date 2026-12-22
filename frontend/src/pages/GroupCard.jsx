
function GroupCard({ group, onDelete }) {
    return (
        <div className="group-card">
            <div className="group-card-icon">
                {group.name.charAt(0).toUpperCase()}
            </div>

            <div className="group-card-details">
                <h3>{group.name}</h3>
                <p>{group.description}</p>
            </div>

            <button
                className="group-delete-button"
                onClick={() => onDelete(group.id)}
            >
                Delete
            </button>
        </div>
    );
}

export default GroupCard;
