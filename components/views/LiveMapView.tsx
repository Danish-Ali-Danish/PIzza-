
import React, { useEffect, useRef, useState } from 'react';
import { createRoot, Root } from 'react-dom/client';
import Card from '../ui/Card';
import { mockRiders as initialRiders } from '../../constants';
import { TruckIcon } from '../icons/IconCollection';
import type { Rider } from '../../types';
import { useTheme } from '../../contexts/ThemeContext';

// Custom dark theme for Google Maps
const darkMapStyles = [
  { elementType: "geometry", stylers: [{ color: "#242f3e" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#242f3e" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#746855" }] },
  { featureType: "administrative.locality", elementType: "labels.text.fill", stylers: [{ color: "#d59563" }] },
  { featureType: "poi", elementType: "labels.text.fill", stylers: [{ color: "#d59563" }] },
  { featureType: "poi.park", elementType: "geometry", stylers: [{ color: "#263c3f" }] },
  { featureType: "poi.park", elementType: "labels.text.fill", stylers: [{ color: "#6b9a76" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#38414e" }] },
  { featureType: "road", elementType: "geometry.stroke", stylers: [{ color: "#212a37" }] },
  { featureType: "road", elementType: "labels.text.fill", stylers: [{ color: "#9ca5b3" }] },
  { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#FF6B35" }, { "lightness": -25 }] },
  { featureType: "road.highway", elementType: "geometry.stroke", stylers: [{ color: "#1f2835" }] },
  { featureType: "transit", elementType: "geometry", stylers: [{ color: "#2f3948" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#17263c" }] },
  { featureType: "water", elementType: "labels.text.fill", stylers: [{ color: "#515c6d" }] },
];

// Custom light theme for Google Maps ("Silver" style)
const lightMapStyles = [
  { elementType: "geometry", stylers: [{ color: "#f5f5f5" }] },
  { elementType: "labels.icon", stylers: [{ visibility: "off" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#616161" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#f5f5f5" }] },
  { featureType: "administrative.land_parcel", elementType: "labels.text.fill", stylers: [{ color: "#bdbdbd" }] },
  { featureType: "poi", elementType: "geometry", stylers: [{ color: "#eeeeee" }] },
  { featureType: "poi", elementType: "labels.text.fill", stylers: [{ color: "#757575" }] },
  { featureType: "poi.park", elementType: "geometry", stylers: [{ color: "#e5e5e5" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#ffffff" }] },
  { featureType: "road.arterial", elementType: "labels.text.fill", stylers: [{ color: "#757575" }] },
  { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#dadada" }] },
  { featureType: "road.highway", stylers: [{ color: "#FF6B35" }, { "lightness": 25 }] },
  { featureType: "road.local", elementType: "labels.text.fill", stylers: [{ color: "#9e9e9e" }] },
  { featureType: "transit.line", elementType: "geometry", stylers: [{ color: "#e5e5e5" }] },
  { featureType: "transit.station", elementType: "geometry", stylers: [{ color: "#eeeeee" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#c9c9c9" }] },
  { featureType: "water", elementType: "labels.text.fill", stylers: [{ color: "#9e9e9e" }] },
];

// Google Maps script loader utility
const loadGoogleMapsScript = (apiKey: string, callback: () => void) => {
  if ((window as any).google && (window as any).google.maps) {
    callback();
    return;
  }
  const existingScript = document.getElementById('googleMapsScript');
  if (existingScript) {
    existingScript.addEventListener('load', () => callback());
    return;
  }
  const script = document.createElement('script');
  script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}`;
  script.id = 'googleMapsScript';
  script.async = true;
  script.defer = true;
  script.onload = () => callback();
  document.head.appendChild(script);
};


const LiveMapView: React.FC = () => {
    const mapRef = useRef<HTMLDivElement>(null);
    const [map, setMap] = useState<any | null>(null);
    const [riders, setRiders] = useState<Rider[]>(initialRiders);
    const [scriptLoaded, setScriptLoaded] = useState(false);
    const [apiKeyError, setApiKeyError] = useState(false);
    const { theme } = useTheme();
    
    // useRef to hold the dynamically created marker component
    const RiderMarkerComponent = useRef<React.FC<{ map: any; rider: Rider }> | null>(null);

    useEffect(() => {
        const apiKey = process.env.API_KEY;
        
        if (!apiKey) {
            console.error("Google Maps API key is missing.");
            setApiKeyError(true);
            return;
        }

        loadGoogleMapsScript(apiKey, () => {
            // Define the CustomMapMarker class only after the script is loaded
            class CustomMapMarker extends (window as any).google.maps.OverlayView {
                private latlng: any;
                private container: HTMLDivElement;
                private content: React.ReactNode;
                private root: Root;

                constructor(latlng: any, content: React.ReactNode) {
                    super();
                    this.latlng = latlng;
                    this.content = content;
                    this.container = document.createElement('div');
                    this.container.style.position = 'absolute';
                    this.root = createRoot(this.container);
                }

                onAdd() {
                    this.getPanes().floatPane.appendChild(this.container);
                    this.root.render(this.content);
                }

                onRemove() {
                    this.root.unmount();
                    if (this.container.parentNode) {
                        this.container.parentNode.removeChild(this.container);
                    }
                }

                draw() {
                    const projection = this.getProjection();
                    if (!projection) return;
                    const point = projection.fromLatLngToDivPixel(this.latlng);
                    if (point) {
                        this.container.style.left = `${point.x}px`;
                        this.container.style.top = `${point.y}px`;
                        this.container.style.transform = 'translate(-50%, -50%)';
                    }
                }
                
                updatePosition(latlng: any) {
                    this.latlng = latlng;
                    this.draw();
                }
            }

            // Create a React component that uses the class we just defined
            RiderMarkerComponent.current = ({ map, rider }) => {
                const overlayRef = useRef<any>(null);

                useEffect(() => {
                    const latLng = new (window as any).google.maps.LatLng(rider.position.lat, rider.position.lng);

                    if (!overlayRef.current) {
                        overlayRef.current = new CustomMapMarker(
                            latLng,
                            <div className="group relative flex flex-col items-center">
                                <div className="bg-brand-surface-light dark:bg-brand-surface p-2 rounded-full shadow-lg border-2 border-brand-orange animate-pulse-rider">
                                    <TruckIcon className="w-6 h-6 text-brand-orange" />
                                </div>
                                <div className="absolute bottom-full mb-2 w-max bg-brand-light-secondary dark:bg-brand-dark-secondary text-brand-text-light dark:text-white text-xs rounded-md px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg border border-gray-200 dark:border-gray-700">
                                    <p className="font-bold">{rider.name}</p>
                                    <p className="font-mono text-brand-orange">{rider.orderId}</p>
                                </div>
                            </div>
                        );
                        overlayRef.current.setMap(map);
                    } else {
                        overlayRef.current.updatePosition(latLng);
                    }
                }, [map, rider]);

                useEffect(() => {
                    return () => {
                        if (overlayRef.current) {
                            overlayRef.current.setMap(null);
                        }
                    };
                }, []);

                return null;
            };

            setScriptLoaded(true);
        });
    }, []);

    useEffect(() => {
        if (scriptLoaded && mapRef.current && !map) {
            const googleMap = new (window as any).google.maps.Map(mapRef.current!, {
                center: { lat: 41.8781, lng: -87.6298 }, // Chicago
                zoom: 13,
                styles: theme === 'dark' ? darkMapStyles : lightMapStyles,
                disableDefaultUI: true,
                zoomControl: true,
            });
            setMap(googleMap);
        } else if (map) {
             map.setOptions({ styles: theme === 'dark' ? darkMapStyles : lightMapStyles });
        }
    }, [scriptLoaded, map, theme]);

    // Simulate rider movement
    useEffect(() => {
        const interval = setInterval(() => {
            setRiders(prevRiders => 
                prevRiders.map(rider => ({
                    ...rider,
                    position: {
                        lat: rider.position.lat + (Math.random() - 0.5) * 0.001,
                        lng: rider.position.lng + (Math.random() - 0.5) * 0.001,
                    }
                }))
            );
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const CurrentRiderMarker = RiderMarkerComponent.current;

    return (
        <div className="space-y-6 h-full flex flex-col">
            <h1 className="text-3xl font-montserrat">Live Order Tracking</h1>
            <Card className="flex-1 relative overflow-hidden !p-0">
                <div ref={mapRef} className="w-full h-full bg-gray-200 dark:bg-brand-dark flex items-center justify-center text-brand-text-secondary-light dark:text-brand-text-secondary">
                  {apiKeyError && <span className="text-brand-red text-center p-4">Error: Google Maps API key is not configured or is invalid.</span>}
                  {!apiKeyError && !scriptLoaded && <span>Loading Map...</span>}
                </div>
                {map && CurrentRiderMarker && riders.map(rider => (
                    <CurrentRiderMarker key={rider.id} map={map} rider={rider} />
                ))}
            </Card>
            <style>{`
                @keyframes pulse-rider {
                    0%, 100% {
                        box-shadow: 0 0 0 0 rgba(255, 107, 53, 0.7);
                    }
                    50% {
                        box-shadow: 0 0 0 10px rgba(255, 107, 53, 0);
                    }
                }
                .animate-pulse-rider {
                    animation: pulse-rider 2s infinite;
                }
            `}</style>
        </div>
    );
};

export default LiveMapView;
