const API_URL = "https://dummyjson.com/users";

export async function getUsers() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Could not load users data.");
  }

  const data = await response.json();
  return data.users;
}