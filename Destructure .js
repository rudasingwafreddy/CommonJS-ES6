const user = [
  {
    firstname: "Jolivet",
    lastname: "Shema",
    age: 24,
    city: "Kigali",
    skills: ["React", "Node", "UI/UX"],
  }
];
const [{ firstname, lastname, city, skills }] = user;

console.log(`${firstname} ${lastname} lives in ${city} and is skilled in ${skills.join(", ")}.`);
