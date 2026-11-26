export const authorize = () => {
  return new Promise((res) => {
    res({ token: "a fake token" });
  });
};

export const checkToken = () => {
  return new Promise((res) => {
    res({
      data: {
        name: "fake user",
        email: "fake@example.com",
        _id: "fake-id",
      },
    });
  });
};
