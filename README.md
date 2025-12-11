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

