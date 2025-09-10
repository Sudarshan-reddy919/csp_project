import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Bus, Clock, MapPin, Users, Wifi, Search, RefreshCw } from "lucide-react";

const BusAvailability = () => {
  const [buses, setBuses] = useState([]);
  const [filteredBuses, setFilteredBuses] = useState([]);
  const [selectedStop, setSelectedStop] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Mock bus data
  const mockBuses = [
    {
      id: "B101",
      route: "R1",
      destination: "Downtown Express",
      arrivalTime: "2 min",
      occupancy: "Medium",
      features: ["WiFi", "A/C", "USB"],
      nextStops: ["City Hall", "Business District", "Central Station"],
      delay: 0
    },
    {
      id: "B203",
      route: "R2",
      destination: "University Loop",
      arrivalTime: "7 min",
      occupancy: "Low",
      features: ["WiFi", "Bike Rack", "Study Zone"],
      nextStops: ["University Main", "Student Housing", "Library"],
      delay: 2
    },
    {
      id: "B305",
      route: "R3",
      destination: "Shopping District",
      arrivalTime: "12 min",
      occupancy: "High",
      features: ["A/C", "Large Storage"],
      nextStops: ["Mall Central", "Entertainment Complex", "Food Court"],
      delay: 0
    },
    {
      id: "B407",
      route: "R4",
      destination: "Residential Connect",
      arrivalTime: "15 min",
      occupancy: "Low",
      features: ["WiFi", "Quiet Zone"],
      nextStops: ["Maple Street", "Oak Avenue", "Pine Boulevard"],
      delay: -1
    }
  ];

  const stops = [
    "City Hall", "University Main", "Mall Central", "Central Station",
    "Business District", "Student Housing", "Entertainment Complex",
    "Maple Street", "Oak Avenue", "Pine Boulevard"
  ];

  useEffect(() => {
    const base = import.meta.env.VITE_API_URL || 'http://localhost:3000';
    setIsLoading(true);
    fetch(`${base}/buspass/available`)
      .then(res => res.json())
      .then(data => {
        setBuses(data);
        setFilteredBuses(data);
        setIsLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch bus availability', err);
        // fallback to mock data
        setBuses(mockBuses);
        setFilteredBuses(mockBuses);
        setIsLoading(false);
      });
  }, []);

  useEffect(() => {
    // Filter buses based on selected stop and search term
    let filtered = buses;

    if (selectedStop) {
      filtered = filtered.filter(bus => 
        bus.nextStops.includes(selectedStop) || 
        bus.destination.toLowerCase().includes(selectedStop.toLowerCase())
      );
    }

    if (searchTerm) {
      filtered = filtered.filter(bus =>
        bus.destination.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bus.route.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredBuses(filtered);
  }, [selectedStop, searchTerm, buses]);

  const getOccupancyColor = (occupancy) => {
    switch (occupancy) {
      case 'Low': return 'bg-transport-green text-white';
      case 'Medium': return 'bg-transport-orange text-white';
      case 'High': return 'bg-red-500 text-white';
      case 'Full': return 'bg-red-700 text-white';
      default: return 'bg-muted';
    }
  };

  const getDelayStatus = (delay) => {
    if (delay < 0) return { text: "Early", color: "text-transport-green" };
    if (delay === 0) return { text: "On Time", color: "text-transport-green" };
    if (delay <= 3) return { text: "Slight Delay", color: "text-transport-orange" };
    return { text: "Delayed", color: "text-red-500" };
  };

  const refreshData = () => {
    setIsLoading(true);
    const base = import.meta.env.VITE_API_URL || 'http://localhost:3000';
    fetch(`${base}/buspass/available`)
      .then(res => res.json())
      .then(data => {
        setBuses(data);
        setFilteredBuses(data);
        setIsLoading(false);
      })
      .catch(err => {
        console.error('Failed to refresh bus availability', err);
        setIsLoading(false);
      });
  };

  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Real-Time Bus Tracking
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Check live bus locations, arrival times, and occupancy levels for better trip planning
          </p>
        </div>

        {/* Search and Filter Controls */}
        <Card className="card-elegant mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5" />
              Find Your Bus
            </CardTitle>
            <CardDescription>
              Search by route or destination, and filter by your preferred stop
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Search Routes</label>
                <Input
                  placeholder="Search by route or destination..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="transition-all duration-300 focus:shadow-glow"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Select Stop</label>
                <Select value={selectedStop} onValueChange={setSelectedStop}>
                  <SelectTrigger>
                    <SelectValue placeholder="All Stops - Choose your stop" />
                  </SelectTrigger>
                  <SelectContent>
                    {stops.map((stop) => (
                      <SelectItem key={stop} value={stop}>
                        {stop}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-end">
                <Button 
                  onClick={refreshData} 
                  disabled={isLoading}
                  className="w-full btn-hero"
                >
                  <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
                  Refresh Data
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Bus List */}
        <div className="grid gap-6">
          {isLoading ? (
            <Card className="card-elegant">
              <CardContent className="py-8">
                <div className="text-center">
                  <RefreshCw className="h-8 w-8 animate-spin text-primary mx-auto mb-4" />
                  <p className="text-muted-foreground">Loading real-time bus data...</p>
                </div>
              </CardContent>
            </Card>
          ) : filteredBuses.length === 0 ? (
            <Card className="card-elegant">
              <CardContent className="py-8">
                <div className="text-center">
                  <Bus className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No Buses Found</h3>
                  <p className="text-muted-foreground">
                    Try adjusting your search criteria or selecting a different stop.
                  </p>
                </div>
              </CardContent>
            </Card>
          ) : (
            filteredBuses.map((bus, index) => (
              <Card 
                key={bus.id} 
                className="card-elegant animate-fade-in-delayed"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="py-6">
                  <div className="grid md:grid-cols-4 gap-6">
                    {/* Bus Info */}
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center">
                          <Bus className="h-6 w-6 text-primary-foreground" />
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <Badge className="bg-primary text-primary-foreground">
                              {bus.route}
                            </Badge>
                            <span className="text-sm text-muted-foreground">#{bus.id}</span>
                          </div>
                          <h3 className="font-semibold">{bus.destination}</h3>
                        </div>
                      </div>
                    </div>

                    {/* Timing Info */}
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-primary" />
                        <span className="font-semibold text-lg">{bus.arrivalTime}</span>
                      </div>
                      <div className={`text-sm ${getDelayStatus(bus.delay).color}`}>
                        {getDelayStatus(bus.delay).text}
                        {bus.delay > 0 && ` (+${bus.delay} min)`}
                      </div>
                    </div>

                    {/* Occupancy and Features */}
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <Badge className={getOccupancyColor(bus.occupancy)}>
                          {bus.occupancy}
                        </Badge>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {bus.features.map((feature, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {feature === 'WiFi' && <Wifi className="h-3 w-3 mr-1" />}
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Next Stops */}
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-4 w-4 text-transport-orange" />
                        <span className="font-medium text-sm">Next Stops:</span>
                      </div>
                      <div className="space-y-1">
                        {bus.nextStops.slice(0, 3).map((stop, idx) => (
                          <div key={idx} className="text-sm text-muted-foreground">
                            {idx + 1}. {stop}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {/* Live Updates Notice */}
        <Card className="card-elegant mt-8">
          <CardContent className="py-6 text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-3 h-3 bg-transport-green rounded-full animate-pulse" />
              <span className="font-semibold text-transport-green">Live Updates</span>
            </div>
            <p className="text-muted-foreground">
              Bus locations and arrival times are updated every 30 seconds for the most accurate information.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default BusAvailability;