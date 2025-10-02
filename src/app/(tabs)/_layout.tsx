import { Icon, Label, NativeTabs } from "expo-router/unstable-native-tabs";
import React from "react";

export default function TabLayout() {
  return (
    <NativeTabs>
      <NativeTabs.Trigger name="index">
        <Label>Camera</Label>
        <Icon sf="camera.fill" drawable="custom_android_drawable" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="library">
        <Icon sf="photo" drawable="custom_settings_drawable" />
        <Label>Library</Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
