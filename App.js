const parent = React.createElement("div", { id: "parent" }, [
  React.createElement("div", { id: "child" }, [
    React.createElement("h1", { id: "heading_1" }, "I'm H1 Tag"),
    React.createElement("h2", { id: "heading_2" }, "I'm H2 Tag"),
  ]),
  React.createElement("div", { id: "child" }, [
    React.createElement("h1", { id: "heading_1" }, "I'm H1 Tag"),
    React.createElement("h2", { id: "heading_2" }, "I'm H2 Tag"),
  ]),
]);

// const heading = React.createElement(
//   "h1",
//   { id: "heading" },
//   "Hello world fron React!",
// );

// console.log(heading);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);
