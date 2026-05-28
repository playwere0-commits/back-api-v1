import { supabase } from "../config/supabase.js";

export async function fetchMatches() {

  const { data, error } = await supabase
    .from("matches")
    .select(`
  external_id,
  season,
  status,
  status_description,
  minute,
  home_score,
  away_score,
  home_penalties,
  away_penalties,
  kickoff,
  round,
  country_code,
  slug,

  home_team:team!matches_home_team_fk (
    external_id,
    name,
    logo
  ),

  away_team:team!matches_away_team_fk (
    external_id,
    name,
    logo
  ),

  league:leagues!matches_league_fk (
    external_id,
    name,
    logo
  )
`)
    .limit(20);

  if (error) {
    throw error;
  }

  return data;
}