import axios from "axios";

const API_KEY = ""; //api_keyen skal ligge her

export async function searchGames(query) {
  const res = await axios.get("https://api.rawg.io/api/games", {
    params: {
      key: API_KEY,
      search: query,
      page_size: 12
    }
  });

  return res.data.results;
}