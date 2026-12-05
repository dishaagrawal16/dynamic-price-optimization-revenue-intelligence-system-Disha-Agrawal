import api from "./api";

export const loginUser = async (credentials) => {
  const response = await api.post("/auth/login", credentials);
  return response.data;
};

export const registerUser = async (userData) => {
  const response = await api.post("/auth/register", userData);
  return response.data;
};

// Turn an axios error into a message a user can understand
export const getErrorMessage = (error, fallback) => {
  if (error.code === "ECONNABORTED") {
    return "Server is taking too long to respond. Please try again in a minute.";
  }
  if (!error.response) {
    return "Cannot reach the server. It may be waking up - please wait 30 seconds and try again.";
  }
  const detail = error.response.data?.detail;
  if (typeof detail === "string") return detail;
  if (Array.isArray(detail) && detail.length) {
    // FastAPI validation errors, e.g. invalid email
    const field = detail[0].loc?.[detail[0].loc.length - 1];
    if (field === "email") return "Please enter a valid email address";
    return `${field ? field + ": " : ""}${detail[0].msg}`;
  }
  return fallback;
};