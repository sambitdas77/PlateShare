import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, Search, Navigation } from 'lucide-react';
import GoogleMaps from './google-maps';

interface LocationPickerProps {
  onLocationSelect: (location: {
    address: string;
    lat: number;
    lng: number;
  }) => void;
  initialLocation?: {
    address: string;
    lat: number;
    lng: number;
  };
  className?: string;
}

export default function LocationPicker({
  onLocationSelect,
  initialLocation,
  className = ''
}: LocationPickerProps) {
  const [selectedLocation, setSelectedLocation] = useState<{
    address: string;
    lat: number;
    lng: number;
  } | null>(initialLocation || null);

  const [searchQuery, setSearchQuery] = useState(initialLocation?.address || '');
  const [isSearching, setIsSearching] = useState(false);

  // Get current location
  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by this browser.');
      return;
    }

    setIsSearching(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        
        try {
          // Reverse geocoding to get address
          const response = await fetch(
            `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${process.env.REACT_APP_GOOGLE_MAPS_API_KEY}`
          );
          const data = await response.json();
          
          if (data.results && data.results.length > 0) {
            const address = data.results[0].formatted_address;
            const location = { address, lat, lng };
            setSelectedLocation(location);
            setSearchQuery(address);
            onLocationSelect(location);
          }
        } catch (error) {
          console.error('Error getting address:', error);
          // Fallback to coordinates
          const address = `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
          const location = { address, lat, lng };
          setSelectedLocation(location);
          setSearchQuery(address);
          onLocationSelect(location);
        }
        
        setIsSearching(false);
      },
      (error) => {
        console.error('Error getting location:', error);
        alert('Unable to get your location. Please check location permissions.');
        setIsSearching(false);
      }
    );
  };

  // Search for location
  const searchLocation = async () => {
    if (!searchQuery.trim()) return;

    setIsSearching(true);
    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(searchQuery)}&key=${process.env.REACT_APP_GOOGLE_MAPS_API_KEY}`
      );
      const data = await response.json();
      
      if (data.results && data.results.length > 0) {
        const result = data.results[0];
        const lat = result.geometry.location.lat;
        const lng = result.geometry.location.lng;
        const address = result.formatted_address;
        
        const location = { address, lat, lng };
        setSelectedLocation(location);
        onLocationSelect(location);
      } else {
        alert('Location not found. Please try a different search term.');
      }
    } catch (error) {
      console.error('Error searching location:', error);
      alert('Error searching for location. Please try again.');
    }
    
    setIsSearching(false);
  };

  // Handle map click
  const handleMapClick = async (lat: number, lng: number) => {
    try {
      // Reverse geocoding to get address
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${process.env.REACT_APP_GOOGLE_MAPS_API_KEY}`
      );
      const data = await response.json();
      
      if (data.results && data.results.length > 0) {
        const address = data.results[0].formatted_address;
        const location = { address, lat, lng };
        setSelectedLocation(location);
        setSearchQuery(address);
        onLocationSelect(location);
      } else {
        // Fallback to coordinates
        const address = `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
        const location = { address, lat, lng };
        setSelectedLocation(location);
        setSearchQuery(address);
        onLocationSelect(location);
      }
    } catch (error) {
      console.error('Error getting address:', error);
      // Fallback to coordinates
      const address = `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
      const location = { address, lat, lng };
      setSelectedLocation(location);
      setSearchQuery(address);
      onLocationSelect(location);
    }
  };

  return (
    <Card className={`w-full ${className}`}>
      <CardHeader>
        <CardTitle className="text-black flex items-center gap-2">
          <MapPin className="h-5 w-5" />
          Select Location
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Search Bar */}
        <div className="space-y-2">
          <Label htmlFor="location-search" className="text-black">Search Address</Label>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                id="location-search"
                type="text"
                placeholder="Enter address or place name"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 form-input"
                onKeyPress={(e) => e.key === 'Enter' && searchLocation()}
              />
            </div>
            <Button
              onClick={searchLocation}
              disabled={isSearching || !searchQuery.trim()}
              className="bg-primary text-white hover:bg-primary/90"
            >
              {isSearching ? 'Searching...' : 'Search'}
            </Button>
          </div>
        </div>

        {/* Current Location Button */}
        <Button
          onClick={getCurrentLocation}
          disabled={isSearching}
          variant="outline"
          className="w-full border-primary text-primary hover:bg-primary hover:text-white"
        >
          <Navigation className="mr-2 h-4 w-4" />
          {isSearching ? 'Getting Location...' : 'Use Current Location'}
        </Button>

        {/* Map */}
        <div className="space-y-2">
          <Label className="text-black">Click on map to select location</Label>
          <GoogleMaps
            center={selectedLocation ? { lat: selectedLocation.lat, lng: selectedLocation.lng } : undefined}
            zoom={selectedLocation ? 15 : 10}
            onMapClick={handleMapClick}
            height="300px"
            className="border border-gray-300 rounded-lg"
          />
        </div>

        {/* Selected Location Display */}
        {selectedLocation && (
          <div className="p-3 bg-gray-50 rounded-lg border">
            <h4 className="font-medium text-black mb-1">Selected Location:</h4>
            <p className="text-gray-700 text-sm">{selectedLocation.address}</p>
            <p className="text-gray-500 text-xs mt-1">
              Coordinates: {selectedLocation.lat.toFixed(6)}, {selectedLocation.lng.toFixed(6)}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
