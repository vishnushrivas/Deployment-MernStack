function ItemCard({ item, toggleLike, deleteItem }) {
  return (
    <div className="col-md-4 mb-3">
      <div className="card shadow-sm">
        <div className="card-body">
          <h5>{item.title}</h5>

          <div className="d-flex justify-content-between mt-2">
            <button
              className={`btn ${item.liked ? "btn-success" : "btn-outline-success"}`}
              onClick={() => toggleLike(item.id)}
            >
              {item.liked ? "Liked ❤️" : "Like"}
            </button>

            <button className="btn btn-danger" onClick={() => deleteItem(item.id)}>
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ItemCard;
