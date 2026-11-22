export const authorize = (email, password) => {
  return new Promise((res, rej) => {
    res({ token: "a fake token" });
  });
};

export const checkToken = (token) => {
  return new Promise((res, rej) => {
    res({
      data: {
        name: "fake user",
        email: "fake@example.com",
        _id: "fake-id",
      },
    });
  });
};
