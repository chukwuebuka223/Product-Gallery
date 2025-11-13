function StockIndicator({ isAvailable }) {
  return (
    <p className={isAvailable ? "in-stock" : "out-of-stock"}>
      {isAvailable ? "In Stock" : "Out of Stock"}
    </p>
  );
}

export default StockIndicator;
