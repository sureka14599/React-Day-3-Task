import NestedChild from "./NestedChild";

function NestedParent() {
  return (
    <div>
      <h3>Now its a Parent Component</h3>
      <NestedChild />
    </div>
  );
}

export default NestedParent;
