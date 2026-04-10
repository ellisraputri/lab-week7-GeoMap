import React from "react";
import { StyleSheet } from "react-native";
import MapView, {
  Circle,
  Polygon,
  Polyline,
  PROVIDER_GOOGLE
} from "react-native-maps";

export default function App() {

  const route = [
    { latitude: -6.1761, longitude: 106.7926 },
    { latitude: -6.22, longitude: 106.8039 },
  ];

  const weeklyPlaces = [
    { latitude: -6.1771, longitude: 106.7910 },
    { latitude: -6.2179, longitude: 106.8137 },
    { latitude: -6.1515, longitude: 106.8919 },
    { latitude: -6.1548, longitude: 106.7304 },
  ];

  return (
    <MapView
      provider={PROVIDER_GOOGLE}
      style={styles.map}
      initialRegion={{
        latitude: -6.22,
        longitude: 106.8039,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      }}
    >
      <Polyline
        coordinates={route}
        strokeWidth={4}
        strokeColor="blue"
      />

      <Polygon
        coordinates={weeklyPlaces}
        fillColor="rgba(255,0,0,0.3)"
        strokeColor="red"
        strokeWidth={2}
      />

      {/* Circle */}
      <Circle
        center={{ latitude: -6.22, longitude: 106.8039 }}
        radius={200}
      />
    </MapView>
  );
}

const styles = StyleSheet.create({
  map: {
    flex: 1,
  },
});