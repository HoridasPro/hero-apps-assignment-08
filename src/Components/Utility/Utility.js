const getBookData = () => {
  const storedBookData = localStorage.getItem("readList");
  if (storedBookData) {
    const data = JSON.parse(storedBookData);
    return data;
  } else {
    return [];
  }
};

const addToBookDB = (id) => {
  const storedBookData = getBookData();
  if (!storedBookData.includes(id)) {
    storedBookData.push(id);
    const data = JSON.stringify(storedBookData);
    localStorage.setItem("readList", data);
    return true;
  } else {
    return false;
  }
};
export { addToBookDB, getBookData };
