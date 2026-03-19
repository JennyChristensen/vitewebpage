export default function Wishlist({ items, onRemove }) {
  return (
    <div className="wishlist">
      <h2>Wishlist</h2>

      {items.length === 0 && <p>Ingen spill</p>}

      {items.map((item) => (
        <div key={item.id} className="wish-item">
          <span>{item.name}</span>
          <button onClick={() => onRemove(item.id)}>X</button>
        </div>
      ))}
    </div>
  );
}