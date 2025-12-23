import "./catalog.css";

const data = [
  {
    id: 1,
    title: "One Piece: Red",
    type: "ANIME MOVIE",
    price: "$15.99",
    rating: "4.9",
    image:
       "https://image.tmdb.org/t/p/w500/ogDXuVkO92GcETZfSofXXemw7gb.jpg",

  },
  {
    id: 2,
    title: "Spider-Man: Across the Spider-Verse",
    type: "ANIMATION MOVIE",
    price: "$19.99",
    rating: "4.9",
    image:
     "https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg"
,
  },
  {
    id: 3,
    title: "Jujutsu Kaisen 0",
    type: "ANIME MOVIE",
    price: "$14.99",
    rating: "4.8",
    image:
       "https://image.tmdb.org/t/p/w500/3pTwMUEavTzVOh6yLN0aEwR7uSy.jpg",
  },,
  
  {
    id: 4,
    title: "Oppenheimer",
    type: "BIOPIC MOVIE",
    price: "$17.99",
    rating: "4.8",
    image:
      "https://upload.wikimedia.org/wikipedia/en/4/4a/Oppenheimer_%28film%29.jpg",
  },
];

function NewProducts() {
  return (
    <div className="catalog">
      <h2>🎬 Movie & Anime Catalog</h2>

      <div className="grid">
        {data.map((item) => (
          <div className="card" key={item.id}>
            <img src={item.image} alt={item.title} />

            <div className="card-body">
              <h4>{item.title}</h4>
              <p className="type">{item.type}</p>

              <div className="row">
                <span>{item.price}</span>
                <span>⭐ {item.rating}</span>
              </div>

              <button>Add to Catalog</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default NewProducts;
