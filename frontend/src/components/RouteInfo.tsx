import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MapPin, Clock, Navigation, Users, Zap } from "lucide-react";

const RouteInfo = () => {
  const [routes, setRoutes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedRoute, setSelectedRoute] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3000/buspass/routes")
      .then(res => res.json())
      .then(data => {
        setRoutes(data);
        setSelectedRoute(data[0]); // Set the first route as the selected route by default
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <section className="py-20 px-4 bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Explore Our Routes
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive route network covering the entire city with convenient connections
          </p>
        </div>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="overview">Route Overview</TabsTrigger>
            <TabsTrigger value="detailed">Detailed View</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {routes.map((route, index) => (
                <Card 
                  key={route.id} 
                  className={`card-elegant cursor-pointer transition-all duration-300 hover:scale-105 ${
                    selectedRoute && selectedRoute.id === route.id ? 'ring-2 ring-primary' : ''
                  } animate-scale-in`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                  onClick={() => setSelectedRoute(route)}
                >
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <Badge className={`${route.color} text-white`}>
                        {route.id}
                      </Badge>
                      <Badge variant="outline">
                        {route.type}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg">{route.name}</CardTitle>
                    <CardDescription>{route.description}</CardDescription>
                  </CardHeader>
                  
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-primary" />
                        <span>{route.duration}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Zap className="h-4 w-4 text-transport-green" />
                        <span>{route.frequency}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-4 w-4 text-transport-orange" />
                        <span>{route.stops.length} stops</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span>{route.passengers}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Selected Route Details */}
            {selectedRoute && (
              <Card className="card-elegant">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-2xl flex items-center gap-3">
                        <Badge className={`${selectedRoute.color} text-white text-lg px-3 py-1`}>
                          {selectedRoute.id}
                        </Badge>
                        {selectedRoute.name}
                      </CardTitle>
                      <CardDescription className="text-base mt-2">
                        {selectedRoute.description}
                      </CardDescription>
                    </div>
                    <Navigation className="h-8 w-8 text-primary" />
                  </div>
                </CardHeader>

                <CardContent>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div>
                      <h4 className="font-semibold mb-3">Route Details</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Duration:</span>
                          <span className="font-medium">{selectedRoute.duration}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Frequency:</span>
                          <span className="font-medium">{selectedRoute.frequency}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Total Stops:</span>
                          <span className="font-medium">{selectedRoute.stops.length}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Passenger Load:</span>
                          <span className="font-medium">{selectedRoute.passengers}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-3">Schedule</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Weekdays:</span>
                          <span className="font-medium">{selectedRoute.schedule.weekday}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Weekends:</span>
                          <span className="font-medium">{selectedRoute.schedule.weekend}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-3">Highlights</h4>
                      <div className="space-y-2">
                        {selectedRoute.highlights.map((highlight, index) => (
                          <Badge key={index} variant="secondary" className="mr-2 mb-2">
                            {highlight}
                          </Badge>
                        ))}
                      </div>
                      <Button className="w-full mt-4 btn-hero">
                        View Full Route Map
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="detailed">
            <Card className="card-elegant">
              <CardHeader>
                <CardTitle className="text-2xl">Interactive Route Map</CardTitle>
                <CardDescription>
                  Detailed map view with real-time bus locations and stop information
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-muted/30 h-96 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="h-16 w-16 text-primary mx-auto mb-4" />
                    <h3 className="text-xl font-semibold mb-2">Interactive Map</h3>
                    <p className="text-muted-foreground">
                      Full route visualization with real-time updates would be integrated here
                    </p>
                    <Button className="mt-4 btn-hero">
                      Launch Full Map View
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default RouteInfo;