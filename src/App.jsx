import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import { TextField, Typography } from "@mui/material";
import MovieCard from "./components/MovieCard";
import { useEffect, useState } from "react";
import useDebounce from "./utils/useDebounce";

const Item = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  textAlign: "center",
}));
export default function BasicGrid() {
  const [search, setSearch] = useState();
  const searchValue = useDebounce(search, 400);
  const [movies, setMovies] = useState([]);
  useEffect(() => {
    const controller = new AbortController();
    const fetchMovies = async () => {
      try {
        const res = await fetch(
          `https://www.omdbapi.com/?s=${searchValue}&apikey=277f4018`,
          { signal: controller.signal },
        );
        const data = await res.json();
        setMovies(data.Search || []);
        // console.log(data.Search);
      } catch (err) {
        console.log(err);
      }
    };

    fetchMovies();
    return () => controller.abort();
  }, [searchValue]);
  // console.log(search);
  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#f5f5f5",
        py: 4,
        px: 2,
      }}
    >
      {/* Header Section */}
      <Box
        sx={{
          maxWidth: 600,
          mx: "auto",
          mb: 4,
          display: "flex",
          flexDirection: "column",
          gap: 2,
          alignItems: "center",
        }}
      >
        <Typography variant="h4" fontWeight="bold">
          Movie Search
        </Typography>

        <TextField
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          fullWidth
          label="Search movies..."
          variant="outlined"
        />
      </Box>

      {/* Movies Grid */}
      <Grid container spacing={2}>
        {movies.length !== 0 ? (
          movies.map((movie) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Box display="flex" justifyContent="center">
                <MovieCard movie={movie} />
              </Box>
            </Grid>
          ))
        ) : (
          <Grid size={12}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                minHeight: "60vh",
                textAlign: "center",
              }}
            >
              <h1>NO MOVIE FOUND</h1>
            </Box>
          </Grid>
        )}
      </Grid>
    </Box>
  );
}
