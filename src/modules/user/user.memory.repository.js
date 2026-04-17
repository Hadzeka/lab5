const users = [];

module.exports = {
  findAll: () => [...users],
  
  findById: (id) => users.find(user => user.id === id),
  
  create: (userData) => {
    const newUser = {
      id: Date.now().toString(),
      name: userData.name,
      email: userData.email,
      createdAt: new Date().toISOString()
    };
    users.push(newUser);
    return newUser;
  },
  
  update: (id, userData) => {
    const index = users.findIndex(user => user.id === id);
    if (index === -1) return null;
    
    users[index] = {
      ...users[index],
      name: userData.name || users[index].name,
      email: userData.email || users[index].email
    };
    return users[index];
  },
  
  delete: (id) => {
    const index = users.findIndex(user => user.id === id);
    if (index === -1) return false;
    users.splice(index, 1);
    return true;
  }
};