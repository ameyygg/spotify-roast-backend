const axios = require("axios");

const clientId = process.env.SPOTIFY_CLIENT_ID;
const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
const spotifyApiBase = "https://api.spotify.com/v1";

// ---------------------- REFRESH TOKEN ----------------------
const getAccessTokenFromRefresh = async (refreshToken) => {
  try {
    const body = new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: refreshToken,
    }).toString();

    const authHeader = `Basic ${Buffer.from(
      `${clientId}:${clientSecret}`
    ).toString("base64")}`;

    const res = await axios.post(
      "https://accounts.spotify.com/api/token",
      body,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: authHeader,
        },
      }
    );

    return res.data.access_token;
  } catch (err) {
    console.error("--- Spotify refresh error ---");
    console.error("status:", err.response?.status);
    console.error("body:", JSON.stringify(err.response?.data, null, 2));
    console.error("headers:", JSON.stringify(err.response?.headers, null, 2));
    console.error("-----------------------------");
    throw err;
  }
};

// ---------------------- TOP ARTISTS ----------------------
const getTopArtists = async (
  accessToken,
  time_range = "short_term",
  limit = 20
) => {
  const res = await axios.get(`${spotifyApiBase}/me/top/artists`, {
    headers: { Authorization: `Bearer ${accessToken}` },
    params: { time_range, limit },
  });
  return res.data.items || [];
};

// ---------------------- TOP TRACKS ----------------------
const getTopTracks = async (
  accessToken,
  time_range = "short_term",
  limit = 20
) => {
  const res = await axios.get(`${spotifyApiBase}/me/top/tracks`, {
    headers: { Authorization: `Bearer ${accessToken}` },
    params: { time_range, limit },
  });
  return res.data.items || [];
};

// ---------------------- SUMMARY FUNCTION ----------------------
const summarize = (artists, tracks) => {
  const topArtists = artists.map((a) => a.name);

  // Genre map
  const genresMap = {};
  artists.forEach((a) => {
    (a.genres || []).forEach((g) => {
      genresMap[g] = (genresMap[g] || 0) + 1;
    });
  });

  const genres = Object.keys(genresMap)
    .sort((a, b) => genresMap[b] - genresMap[a])
    .slice(0, 6);

  // Track info (name + artist)
  const topTracks = tracks.map((t) => ({
    name: t.name,
    artist: t.artists?.[0]?.name || "Unknown",
    id: t.id,
  }));

  // Popularity
  const popularity = tracks.length
    ? Math.round(
        tracks.reduce((sum, t) => sum + (t.popularity || 0), 0) /
          tracks.length
      )
    : 0;

  return {
    topArtists,
    topTracks,
    genres,
    stats: {
      avgPopularity: popularity,
      trackCount: tracks.length,
      artistCount: artists.length,
    },
  };
};

// ---------------------- MAIN AGGREGATE FUNCTION ----------------------
const getUserDataSummary = async (refreshToken) => {
  const accessToken = await getAccessTokenFromRefresh(refreshToken);

  const [artists, tracks] = await Promise.all([
    getTopArtists(accessToken, "short_term", 20),
    getTopTracks(accessToken, "short_term", 20),
  ]);

  return summarize(artists, tracks);
};

module.exports = {
  getUserDataSummary,
  getAccessTokenFromRefresh,
  getTopArtists,
  getTopTracks,
};
