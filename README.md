# Song Guessing Game

A React-based song guessing game that plays random sections of songs from your music library.

## Features

- Loads songs from `metadata.json`
- Plays random 15-second sections of random songs
- Reveal button to show song information (title, artist, year, genre)
- Next song button to skip to a new random song
- Play again button to replay the current section

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### Build

```bash
npm run build
```

## Deployment

This project is configured for GitHub Pages deployment.

### Automatic Deployment (Recommended)

The project includes a GitHub Actions workflow that automatically deploys to GitHub Pages when you push to the `main` branch.

**Setup Steps:**

1. Push your code to a GitHub repository
2. Go to your repository settings on GitHub
3. Navigate to **Settings** → **Pages**
4. Under **Source**, select **GitHub Actions**
5. The workflow will automatically deploy on every push to `main`

Your site will be available at: `https://[your-username].github.io/[repository-name]/`

### Manual Deployment

You can also deploy manually using:

```bash
npm run deploy
```

This will build the project and push it to the `gh-pages` branch.

## Project Structure

- `src/App.jsx` - Main app component
- `src/components/SongGame.jsx` - Game logic and UI
- `musics/metadata.json` - Song metadata
- `musics/*.mp3` - Audio files

## Metadata Format

The `metadata.json` file should follow this structure:

```json
{
  "music": [
    {
      "name": "Song Name",
      "artist": "Artist Name",
      "year": 2023,
      "genre": "Genre",
      "path": "filename.mp3"
    }
  ]
}
```

