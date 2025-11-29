export const getFromStorage = (key) => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
};

export const saveToStorage = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const addItem = (key, item) => {
  const data = getFromStorage(key);
  data.push(item);
  saveToStorage(key, data);
};

export const updateItem = (key, id, updatedItem) => {
  const data = getFromStorage(key);
  const index = data.findIndex(item => item.id === id);
  if (index !== -1) {
    data[index] = { ...data[index], ...updatedItem };
    saveToStorage(key, data);
  }
};

export const deleteItem = (key, id) => {
  const data = getFromStorage(key);
  const filteredData = data.filter(item => item.id !== id);
  saveToStorage(key, filteredData);
};

export const generateId = (key) => {
  const data = getFromStorage(key);
  return data.length > 0 ? Math.max(...data.map(item => item.id)) + 1 : 1;
};
