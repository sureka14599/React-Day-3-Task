function Conditional() {
  const isCool = true;

  return (
    <div>
      {isCool && <h3>React is Cool!</h3>}
    </div>
  );
}

export default Conditional;
