function getUserName(user) {
  if (!user || !user.name) {
    return "GUEST";
  }
  return user.name.toUpperCase();
}

function displayUser(user) {
  const name = getUserName(user);
  const message = "Welcome, " + name + "!";
  console.log(message);
}

function main() {
  const user1 = { name: "Alice" };
  const user2 = null;
  displayUser(user1);
  displayUser(user2);
}

main();
