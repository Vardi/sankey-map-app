# 🏥 Northern Norway Patient Flow Visualization

An interactive web application for visualizing patient flow data across Northern Norway using an interactive map with Sankey diagram overlays.

![Patient Flow Visualization](https://img.shields.io/badge/React-18-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Leaflet](https://img.shields.io/badge/Leaflet-Maps-green)

## Features

- 📊 **Interactive Sankey Diagrams** - Curved flow lines showing patient movement between cities and hospitals
- 🗺️ **Dynamic Map View** - Powered by Leaflet with custom markers for cities and hospitals
- 📁 **Data Import** - Load sample data or upload your own CSV/JSON files
- 🔍 **Filtering** - Filter flows by specific locations or hospitals
- 💡 **Interactive Tooltips** - Hover over flows to see detailed patient counts
- 📱 **Responsive Design** - Works on desktop and mobile devices
- 📈 **Real-time Statistics** - View total flows and patient counts

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## Usage

### Loading Data

**Option 1: Sample Data**
- Click the "Load Sample Data" button to load pre-configured test data for Northern Norway

**Option 2: Upload Your Own Data**
- Click "Upload Data File" to load a CSV or JSON file
- Download the CSV template for the correct format

### Data Format

#### CSV Format
```csv
StartLocation,EndHospital,NrPatients
Alta,UNN,1003
Harstad,UNN,302
Harstad,Bodø Sykehus,32
```

#### JSON Format
```json
[
  {
    "startLocation": "Alta",
    "endHospital": "UNN",
    "nrPatients": 1003
  },
  {
    "startLocation": "Harstad",
    "endHospital": "UNN",
    "nrPatients": 302
  }
]
```

### Interacting with the Visualization

- **Hover** over flow lines to see patient counts and percentages
- **Click** on flow lines to select and highlight them
- **Click** on map markers to see location statistics
- **Use the filter dropdown** to focus on flows from/to specific locations
- **Zoom and pan** the map to explore different regions

### Supported Locations

The app includes geographic data for these Northern Norway locations:

**Cities:**
- Alta, Harstad, Tromsø, Narvik, Bodø, Hammerfest, Kirkenes, Mo i Rana, Finnsnes, Sortland

**Hospitals:**
- UNN (Universitetssykehuset Nord-Norge, Tromsø)
- Bodø Sykehus
- Hammerfest Sykehus
- Kirkenes Sykehus
- Narvik Sykehus

## Project Structure

```
sankey-map-app/
├── src/
│   ├── components/
│   │   ├── DataLoader.tsx       # File upload and data loading
│   │   ├── MapView.tsx          # Leaflet map with markers
│   │   ├── SankeyOverlay.tsx    # SVG-based Sankey flow overlay
│   │   └── InfoPanel.tsx        # Statistics and controls
│   ├── data/
│   │   ├── locations.ts         # Geographic coordinates
│   │   └── sampleData.ts        # Sample patient flow data
│   ├── types/
│   │   └── index.ts             # TypeScript type definitions
│   ├── App.tsx                  # Main application component
│   ├── App.css                  # Application styles
│   └── main.tsx                 # Application entry point
├── public/                      # Static assets
├── package.json
└── README.md
```

## Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory, ready for deployment.

## Technologies Used

- **React 18** - UI framework
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool and dev server
- **Leaflet** - Interactive maps
- **React-Leaflet** - React components for Leaflet
- **D3-Sankey** - Flow diagram calculations

## Customization

### Adding New Locations

Edit `src/data/locations.ts` to add new cities or hospitals:

```typescript
{ name: 'Your City', lat: 69.1234, lng: 18.5678, type: 'city' }
```

### Styling

Modify `src/App.css` to customize colors, fonts, and layout.

## License

MIT License - feel free to use this project for your own purposes.

