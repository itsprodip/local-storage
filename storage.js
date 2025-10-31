const local = 100;
// console.log(local);
localStorage.setItem("abc", 10);
const handleAddToStorage = () => {
  localStorage.setItem("Name", "Prodip sarker");
  const person = {
    name: "Prodip sarker",
    age: 26,
    mobile: "01860931442",
    friends: ["momen", "rooman"],
  };
  const objToString = JSON.stringify(person);
  localStorage.setItem("prodip", objToString);

  
};
const showData = () => {
  const data = localStorage.getItem("prodip");
  const stringToObj = JSON.parse(data);
  const itsJs = document.getElementById("showData");
  const div = document.createElement("div");
  div.innerHTML = `
  <h2>${stringToObj.name}</h2>
  <h3>${stringToObj.mobile}</h3>
   <h3>${stringToObj.friends[0]}</h3>
   <h3>${stringToObj.friends[1]}</h3>
  `;
  itsJs.appendChild(div);
};
