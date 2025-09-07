import axios from "axios";
import { logoutClientOnly, isTokenExpired, getCookie } from "./utils/auth";


const api = axios.create({
  baseURL: "http://localhost:8000",
  withCredentials: true
});

api.interceptors.request.use(
  (config) => {
    const token = getCookie('token');
    
    if (token && isTokenExpired(token)) {
      logoutClientOnly();
      window.location.href = '/login';
      return Promise.reject(new Error('Token expired'));
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);


api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
   
    if (error.response && (error.response.status === 401 || error.response.status === 403)) {
      logoutClientOnly();
      
      
      window.location.href = '/login';
      
      return Promise.reject(new Error('Authentication failed'));
    }
    
    return Promise.reject(error);
  }
);


export const fetchQuotes = async () => {
  const response = await api.get("/quotes"); 
  return response.data.allQuotes || [];
};

export const createQuote = async ({ quote_description, category_name }) => {
  const response = await api.post("/quotes", {
    quote_description,
    category_name,
  });
  return response.data;
};

export const updateQuote = async (id, data) => {
  const response = await api.patch(`/quotes/${id}`, data);
  return response.data;
};

export const deleteQuote = async (id) => {
  const response = await api.delete(`/quotes/${id}`);
  return response.data;
};

export const checkUserReportedQuote = async (quoteId) => {
  const response = await api.get(`/quotes/reports/check/${quoteId}`);
  return response.data.hasReported;
};

export const getLikesForQuote = async (quoteId) => {
  const response = await api.get(`/likes/${quoteId}`);
  return response.data;
};

export const likeQuote = async (quoteId) => {
  const response = await api.post(`/likes/${quoteId}`);
  return response.data;
};



export const getAllCategories = async () => {
  const response = await api.get("/categories");
  return response.data; 
};


export const reportQuote = async (quoteId, reason = "Inappropriate") => {
  const response = await api.post(`/reports/${quoteId}`, { report_description: reason });
  return response.data;
};

export const fetchReports = async () => {
  const response = await api.get("/reports");
  return response.data;
};

export const markReportDone = async (id) => {
  const response = await api.patch(`/reports/${id}`, { report_review_flag: true });
  return response.data;
};


export const fetchComments = async (quoteId) => {
  const response = await api.get(`/comments/${quoteId}`);
  return response.data.commetnsOfTheQuote || [];
};

export const addComment = async (quoteId, text) => {
  const response = await api.post("/comments/", {
    comment_description: text,
    comment_quote_id: quoteId
  });
  return response.data;
};

export const deleteComment = async (id) => {
  const response = await api.delete(`/comments/${id}`);
  return response.data;
};


export const fetchAdminProfile = async () => {
  const response = await api.get("user/admin/profile");
  return response.data.user[0];
};

export const updateAdminProfile = async (data) => {
  const response = await api.patch("user/admin/profile", data);
  return response.data;
};

export default api;