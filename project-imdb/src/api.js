import axios from "axios";

const API = "https://search.imdbot.workers.dev";

export default {
  async searchByTitle(title) {
    const response = await axios.get(`${API}/?q=${title}`);
    return response.data.description;
  },

  async searchByYear(year) {
    const response = await axios.get(`${API}/?q=${year}`);
    return response.data.description;
  },

  async getMovie(id) {
    const response = await axios.get(`${API}/?tt=${id}`);
    return response.data;
  }
};
