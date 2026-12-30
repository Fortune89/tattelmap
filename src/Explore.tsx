
import { useState } from 'react'
import {
  MapContainer,
  TileLayer,
  Marker,
  Tooltip,
  Popup,
  useMapEvents,
} from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

const createLocationIcon = (label: string, emoji: string) =>
  L.divIcon({
    className: 'location-marker',
    html: `<div class="location-tag">${emoji} ${label}</div>`,
    iconSize: [0, 0],
    iconAnchor: [0, 0],
  })

function ZoomTracker({ setZoom }: { setZoom: (zoom: number) => void }) {
  useMapEvents({
    zoomend: (event) => {
      setZoom(event.target.getZoom())
    },
  })

  return null
}

function Explore() {
  const [zoom, setZoom] = useState(13)
  const [category, setCategory] = useState('all')

  return (
    <div className="explore-page">
      <h1>Explore Loughborough 🗺️</h1>

      <p>
        Welcome! This is Loughborough Train Station.
        Your adventure begins now! 🚉✨
      </p>

      <div className="category-filters">
        <button onClick={() => setCategory('all')}>
          🌍 All Places
        </button>
        <button onClick={() => setCategory('cafes')}>
          ☕ Cafés
        </button>
        <button onClick={() => setCategory('arts')}>
          🎨 Arts & Culture
        </button>
        <button onClick={() => setCategory('parks')}>
          🌳 Parks
        </button>
        <button onClick={() => setCategory('shopping')}>
          🛍️ Shopping
        </button>
        <button onClick={() => setCategory('services')}>
          🏦 Essentials
        </button>
      </div>

      <MapContainer
        center={[52.779, -1.205]}
        zoom={14}
        minZoom={13}
        maxZoom={18}
        maxBounds={[
          [52.745, -1.255],
          [52.795, -1.165],
        ]}
        maxBoundsViscosity={1.0}
        style={{ height: '500px', width: '100%' }}
      >
        <ZoomTracker setZoom={setZoom} />

        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Loughborough Train Station */}
        {category === 'all' && (
          <Marker
            position={[52.779, -1.195]}
            icon={createLocationIcon('Train Station', '🚉')}
          >
            <Tooltip>
              🚉 Loughborough Train Station
              <br />
              Your adventure starts here!
            </Tooltip>
          </Marker>
        )}

        {/* Loughborough University */}
        {category === 'all' && (
          <Marker
            position={[52.765, -1.232]}
            icon={createLocationIcon('University', '🎓')}
          >
            <Tooltip>
              🎓 Loughborough University
              <br />
              One of the UK's leading universities!
            </Tooltip>
          </Marker>
        )}

        {/* Loughborough College */}
        {category === 'all' && (
          <Marker
            position={[52.7675, -1.2205]}
            icon={createLocationIcon('College', '🎓')}
          >
            <Tooltip>
              🎓 Loughborough College
              <br />
              Discover campus facilities and student life!
            </Tooltip>
          </Marker>
        )}

        {/* Loughborough Town Centre */}
        {(category === 'all' || category === 'shopping') && (
          <Marker
            position={[52.7714, -1.2047]}
            icon={createLocationIcon('Town Centre', '🛍️')}
          >
            <Tooltip>
              🛍️ Loughborough Town Centre
              <br />
              Explore local shops, cafés, restaurants and more!
            </Tooltip>
          </Marker>
        )}

        {/* Queen's Park */}
        {(category === 'all' || category === 'parks') && (
          <Marker
            position={[52.7688, -1.2085]}
            icon={createLocationIcon("Queen's Park", '🌳')}
          >
            <Tooltip>
              🌳 Queen's Park
              <br />
              A lovely green space with gardens and places to relax!
            </Tooltip>
          </Marker>
        )}

        {/* Nina Café: always on Cafés, zoom 15+ on All Places */}
          {(category === 'cafes' || (category === 'all' && zoom >= 15)) && (
          <Marker
            position={[52.77148, -1.20545]}
            icon={createLocationIcon('Nina Café', '☕')}
          >
            <Tooltip>
              ☕ Nina's Coffee Shop
              <br />
              32 High Street, Loughborough
            </Tooltip>

            <Popup>
              <div style={{ width: '220px', textAlign: 'center' }}>
                <h3>☕ Nina's Coffee Shop</h3>

                <p>
                  Discover this independent café in
                  Loughborough town centre.
                </p>

                <p>📍 32 High Street, LE11 2PZ</p>

                <img
                  src="/nina-cafe/32253.jpg"
                  alt="Outside Nina Café"
                  style={{
                    width: '100%',
                    borderRadius: '8px',
                  }}
                />

                <a
                  href="/nina-cafe/32253.jpg"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'block',
                    marginTop: '10px',
                    padding: '10px',
                    backgroundColor: '#48263F',
                    color: 'white',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    fontWeight: 'bold',
                  }}
                >
                  View café front
                </a>

                <img
                  src="/nina-cafe/32254.jpg"
                  alt="Inside Nina Café with seasonal decorations"
                  style={{
                    width: '100%',
                    borderRadius: '8px',
                    marginTop: '12px',
                  }}
                />

                <a
                  href="https://www.google.com/maps/search/?api=1&query=Nina%20Coffee%2C%2032%20High%20Street%2C%20Loughborough%20LE11%202PZ"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'block',
                    marginTop: '12px',
                    padding: '10px',
                    backgroundColor: '#742C3A',
                    color: 'white',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    fontWeight: 'bold',
                  }}
                >
                  Find Nina Café on Google Maps
                </a>
              </div>
            </Popup>
          </Marker>
        )}

        {/* Sock Gallery: always on Arts, zoom 15+ on All Places */}
          {(category === 'arts' || (category === 'all' && zoom >= 15)) && (
          <Marker
            position={[52.77086, -1.20638]}
            icon={createLocationIcon('Sock Gallery', '🎨')}
          >
            <Tooltip>🎨 Sock Gallery</Tooltip>

            <Popup>
              <div style={{ width: '220px', textAlign: 'center' }}>
                <h3>🎨 Sock Gallery</h3>

                <p>
                  Discover paintings, jewellery and creative
                  exhibitions in Loughborough!
                </p>

                <img
                  src="/gallery/pink-painting.jpg"
                  alt="Pink abstract painting photographed at Sock Gallery"
                  style={{
                    width: '100%',
                    borderRadius: '8px',
                  }}
                />

                <img
                  src="/gallery/cat-painting.jpg"
                  alt="Painting featuring a black cat"
                  style={{
                    width: '100%',
                    borderRadius: '8px',
                    marginTop: '8px',
                  }}
                />

                <img
                  src="/gallery/blue-necklace.jpg"
                  alt="Blue pendant necklace displayed at Sock Gallery"
                  style={{
                    width: '100%',
                    borderRadius: '8px',
                    marginTop: '8px',
                  }}
                />
              </div>
            </Popup>
          </Marker>
            {/* Tesco Extra: always on Shopping, zoom 15+ on All Places */}
          {(category === 'shopping' || (category === 'all' && zoom >= 15)) && (
          <Marker
            position={[52.7587, -1.209]}
            icon={createLocationIcon('Tesco Extra', '🛒')}
          >
            <Tooltip>
              🛒 Tesco Extra
            <br />
              Park Road, LE11 2EX
            </Tooltip>
          </Marker>
          )}

{/* Boots: always on Essentials, zoom 16+ on All Places */}
{(category === 'services' || (category === 'all' && zoom >= 16)) && (
  <Marker
    position={[52.7718, -1.2068]}
    icon={createLocationIcon('Boots', '💊')}
  >
    <Tooltip>
      💊 Boots Pharmacy
      <br />
      12 Market Place, LE11 3EQ
    </Tooltip>
  </Marker>
)}

{/* Lloyds Bank: always on Essentials, zoom 16+ on All Places */}
{(category === 'services' || (category === 'all' && zoom >= 16)) && (
  <Marker
    position={[52.7718, -1.2059]}
    icon={createLocationIcon('Lloyds Bank', '🏦')}
  >
    <Tooltip>
      🏦 Lloyds Bank
      <br />
      37/38 High Street, LE11 2QG
    </Tooltip>
  </Marker>
)}
        )}
      </MapContainer>
    </div>
  )
}

export default Explore
