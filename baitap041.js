import React from "react";
import { View, Button, Alert } from "react-native";

export default function App() {
  return (
    <View style={{ marginTop: 50 }}>
      <Button
        title="Press me"
        onPress={() => alert("hello")}
      />
    </View>
  );
}