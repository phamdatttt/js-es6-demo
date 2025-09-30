const getData = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const success = true;
      if (success) {
        resolve("Dữ liệu đã được tải thành công!");
      } else {
        reject("Lỗi khi tải dữ liệu.");
      }
    }, 2000);
  });
};

getData()
  .then((result) => console.log(result))
  .catch((error) => console.error(error));
