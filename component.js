import React from "react";
import { Button } from "react-native";

export default function ColorButton({ title, color, onPress }) {
  return (
    <Button
      title={title}
      color={color}
      onPress={onPress}
    />
  );
}