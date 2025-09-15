import users from "../data/users.js";

let userList = [...users];

const resolvers = {
  Query: {
    users: () => userList,
    user: (_, { id }) => userList.find((u) => u.id === id),
  },

  Mutation: {
    addUser: (_, { name, email }) => {
      const newUser = {
        id: String(userList.length + 1),
        name,
        email,
      };
      userList.push(newUser);
      return newUser;
    },
  },
};

export default resolvers;
