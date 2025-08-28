const heading = React.createElement(
  "h1",
  { id: "heading", xyz: "hello" },
  "Namste React Nagendra"
);
console.log(heading);
const root = ReactDOM.createRoot(document.getElementById("root"));
console.log(root);
root.render(heading);
