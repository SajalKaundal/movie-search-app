import {
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  CardActions,
  Button,
} from "@mui/material";


export default function MovieCard({movie}) {
  return (
    <>
      <Card sx={{ maxWidth: 400, borderRadius: 3, boxShadow: 3 }}>
        <CardMedia
          component="img"
          image={movie.Poster}
          alt={movie.Title}
          sx={{
            width: "100%",
            height: "auto",
          }}
        />

        <CardContent>
          <Typography variant="h6" fontWeight="bold">
            {movie.Title}
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Year: {movie.Year}
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Type: {movie.Type}
          </Typography>
        </CardContent>

        <CardActions>
          <Button
            size="small"
            variant="contained"
            href={`https://www.imdb.com/title/${movie.imdbID}`}
            target="_blank"
          >
            View on IMDb
          </Button>
        </CardActions>
      </Card>
    </>
  );
}
