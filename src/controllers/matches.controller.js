import { fetchMatches } from "../services/matches.service.js";

export async function getMatches(req, res) {
  try {

    const matches = await fetchMatches();

    res.json(matches);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }
}