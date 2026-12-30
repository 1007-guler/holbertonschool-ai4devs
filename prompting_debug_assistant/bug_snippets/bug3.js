function getUserName(user) {
  return user.name.toUpperCase();
}

function displayUser(user) {
  const name = getUserName(user);
  console.log("Welcome, " + name + "!");
}

function main() {
  const user1 = { name: "Alice" };
  const user2 = null;
  displayUser(user1);
  displayUser(user2);
}

main();