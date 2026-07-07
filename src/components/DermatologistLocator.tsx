import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Phone, Search, Navigation } from 'lucide-react';
import L from 'leaflet';

interface Clinic {
  id: string;
  doctorName: string;
  clinicName: string;
  city: string;
  address: string;
  phone: string;
  workingHours: string;
  coords: [number, number];
}

const VERIFIED_CLINICS: Clinic[] = [
  {
    id: 'c1',
    doctorName: 'Pr. Ait Belkacem / Dr. Ait Ouyahia',
    clinicName: 'Clinique du Val',
    city: 'Algiers',
    address: 'El Biar, Alger',
    phone: '3301 / 021 98 31 60',
    workingHours: '08:00 - 18:00 (Sat-Thu)',
    coords: [36.7725, 3.0294]
  },
  {
    id: 'c2',
    doctorName: 'Dr. Hadi Atika',
    clinicName: 'Cabinet Dr. Al Tubor',
    city: 'Algiers',
    address: 'Coopérative Abbess Laghrour, Kouba, Alger',
    phone: '0554 90 04 70 / 0671 09 65 32',
    workingHours: '08:30 - 17:00 (Sat-Thu)',
    coords: [36.7262, 3.0827]
  },
  {
    id: 'c3',
    doctorName: 'Dr. Dahbia Ait Kaci',
    clinicName: 'Cabinet Dr. Ait Kaci',
    city: 'Algiers',
    address: '77 rue Didouche Mourad, Alger Centre',
    phone: '021 71 97 33',
    workingHours: '09:00 - 16:30 (Sat-Thu)',
    coords: [36.7645, 3.0560]
  },
  {
    id: 'c4',
    doctorName: 'Dr. Benbrahim Bouras Yasmine',
    clinicName: 'Marguerites Dermatology Clinic',
    city: 'Oran',
    address: 'Résidence des Marguerites, Hai El Yasmine, Oran',
    phone: '041 33 59 87 / 0668 04 31 30',
    workingHours: '08:30 - 17:30 (Sat-Thu)',
    coords: [35.6980, -0.6310]
  },
  {
    id: 'c5',
    doctorName: 'Dr. Laroum Chahinez',
    clinicName: 'Cabinet Dr. Laroum (Chehad)',
    city: 'Constantine',
    address: 'Cité Daksi (1), Bât A, Bloc 3 N°26, Constantine',
    phone: '031 73 98 21 / 0541 09 83 33',
    workingHours: '08:00 - 16:00 (Sat-Thu)',
    coords: [36.3570, 6.6385]
  }
];

export const DermatologistLocator: React.FC = () => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<{ [key: string]: L.Marker }>({});

  const [clinics] = useState<Clinic[]>(VERIFIED_CLINICS);
  const [selectedCity, setSelectedCity] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedClinicId, setSelectedClinicId] = useState<string | null>(null);

  // Filter clinics
  const filteredClinics = clinics.filter(clinic => {
    const matchesCity = selectedCity === 'All' || clinic.city === selectedCity;
    const matchesSearch = 
      clinic.doctorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      clinic.clinicName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      clinic.address.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCity && matchesSearch;
  });

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Algeria bounds and center
    const centerLatLng: [number, number] = [36.7525, 3.0419]; // Center on Algiers

    mapRef.current = L.map(mapContainerRef.current, {
      center: centerLatLng,
      zoom: 12,
      zoomControl: false,
    });

    // Add zoom controls on bottom right
    L.control.zoom({
      position: 'bottomright'
    }).addTo(mapRef.current);

    // Standard OpenStreetMap Tiles
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
      maxZoom: 20
    }).addTo(mapRef.current);

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  // Update Markers based on filtered clinics
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    // Clear existing markers
    Object.values(markersRef.current).forEach(marker => marker.remove());
    markersRef.current = {};

    if (filteredClinics.length === 0) return;

    // Custom pulsing orange marker icon using divIcon
    const customIcon = L.divIcon({
      html: `
        <div class="relative w-8 h-8 flex items-center justify-center">
          <span class="absolute w-6 h-6 rounded-full bg-orange-500 opacity-40 animate-ping"></span>
          <span class="relative w-3.5 h-3.5 rounded-full bg-orange-500 border-2 border-white shadow-md"></span>
        </div>
      `,
      className: 'custom-leaflet-icon',
      iconSize: [32, 32],
      iconAnchor: [16, 16]
    });

    // Add markers for filtered clinics
    filteredClinics.forEach(clinic => {
      const marker = L.marker(clinic.coords, { icon: customIcon })
        .addTo(map)
        .on('click', () => {
          setSelectedClinicId(clinic.id);
        });

      // Bind simple popup
      marker.bindPopup(`
        <div class="p-1">
          <p class="font-bold text-slate-900">${clinic.clinicName}</p>
          <p class="text-xs text-slate-500">${clinic.doctorName}</p>
          <p class="text-xs text-slate-400 mt-1">${clinic.phone}</p>
        </div>
      `);

      markersRef.current[clinic.id] = marker;
    });

    // Fit map to fit markers if multiple, or center if single
    if (filteredClinics.length > 1) {
      const group = L.featureGroup(Object.values(markersRef.current));
      map.fitBounds(group.getBounds().pad(0.15));
    } else if (filteredClinics.length === 1) {
      map.setView(filteredClinics[0].coords, 13);
    }
  }, [filteredClinics]);

  // Center map on clicked list item
  const handleClinicSelect = (clinic: Clinic) => {
    setSelectedClinicId(clinic.id);
    const map = mapRef.current;
    const marker = markersRef.current[clinic.id];
    if (map && marker) {
      map.setView(clinic.coords, 14);
      marker.openPopup();
    }
  };

  return (
    <div className="space-y-6 animate-fade-in h-[calc(100vh-140px)] flex flex-col">
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Dermatologist <span className="text-orange-500">Locator</span>
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Access and locate real, publicly verified dermatological experts and clinics across Algeria.
          </p>
        </div>

        {/* Filter controls */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search name or address..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-orange-500 w-48 md:w-60"
            />
          </div>

          <select 
            value={selectedCity} 
            onChange={(e) => setSelectedCity(e.target.value)}
            className="px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-orange-500"
          >
            <option value="All">All Regions</option>
            <option value="Algiers">Algiers</option>
            <option value="Oran">Oran</option>
            <option value="Constantine">Constantine</option>
          </select>
        </div>
      </div>

      {/* Main Container */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm min-h-0">
        
        {/* Sidebar Clinic List */}
        <div className="lg:col-span-1 border-r border-slate-200 dark:border-slate-800 flex flex-col h-full overflow-hidden">
          <div className="p-4 bg-slate-50 dark:bg-slate-900/60 border-b border-slate-200 dark:border-slate-800/80">
            <h2 className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-orange-500" />
              Verified Providers ({filteredClinics.length})
            </h2>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/60">
            {filteredClinics.length === 0 ? (
              <div className="p-8 text-center text-slate-400 text-sm">
                No verified dermatologist locations are currently available.
              </div>
            ) : (
              filteredClinics.map(clinic => (
                <div 
                  key={clinic.id}
                  onClick={() => handleClinicSelect(clinic)}
                  className={`p-4 cursor-pointer hover:bg-orange-500/5 dark:hover:bg-orange-500/10 transition-colors flex gap-3 ${selectedClinicId === clinic.id ? 'bg-orange-500/5 border-l-4 border-orange-500 pl-3' : ''}`}
                >
                  <div className="mt-1 flex-shrink-0 w-8 h-8 rounded-lg bg-orange-100 dark:bg-orange-950/40 flex items-center justify-center">
                    <Navigation className="w-4 h-4 text-orange-500" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm truncate">{clinic.clinicName}</h4>
                    <p className="text-xs font-semibold text-orange-500">{clinic.doctorName}</p>
                    <p className="text-xs text-slate-400 dark:text-slate-400 mt-1 line-clamp-1">{clinic.address}</p>
                    
                    <div className="flex items-center gap-4 mt-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="flex items-center gap-1 font-medium">
                        <Phone className="w-3 h-3 text-slate-400" />
                        {clinic.phone.split('/')[0]}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Leaflet Map Area */}
        <div className="lg:col-span-2 relative h-[300px] lg:h-full min-h-[300px]">
          <div ref={mapContainerRef} className="w-full h-full z-0" />
        </div>

      </div>

    </div>
  );
};
