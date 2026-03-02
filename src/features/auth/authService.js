//AuthService talks to AWS Amplify's Auth module to handle user authentication.
//  It provides functions for logging in, logging out, fetching the current session,
// and getting the current user. Each function is asynchronous and returns a promise that
//  resolves with the result of the corresponding Auth operation.

import {
  signIn,
  signOut,
  fetchAuthSession,
  getCurrentUser,
  signUp,
  confirmSignUp,
} from "aws-amplify/auth";

export const signup = async ({ email, password }) => {
  return await signUp({
    username: email,
    password,
    userAttributes: {
      email,
    },
  });
};
export const login = async (email, password) => {
  const response = await signIn({
    username: email,
    password,
  });
  console.log("Login response:", response);
  return response;
};
export const getUser = async () => {
  return await getCurrentUser();
};

export const logout = async () => {
  return await signOut();
};

export const getToken = async () => {
  const session = await fetchAuthSession();
  return session.tokens?.idToken.toString();
};
