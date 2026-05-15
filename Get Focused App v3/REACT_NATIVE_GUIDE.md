# React Native Conversie Guide - Get Focused

Deze guide helpt bij het omzetten van de huidige web app naar een native iOS/Android app.

## Huidige Status

✅ **Klaar voor conversie:**
- React componenten zijn React Native compatible
- App blocking service interfaces zijn voorbereid
- localStorage wordt gebruikt (vervangen door AsyncStorage in RN)
- Alle UI is responsive en mobile-first

## Stap 1: React Native Project Setup

```bash
# Install React Native CLI
npm install -g react-native-cli

# Create new React Native project
npx react-native init GetFocused --template react-native-template-typescript

# Navigate to project
cd GetFocused
```

## Stap 2: Dependencies Installeren

```bash
# Core dependencies
npm install @react-navigation/native @react-navigation/stack
npm install react-native-screens react-native-safe-area-context

# Storage (replaces localStorage)
npm install @react-native-async-storage/async-storage

# Icons (replaces lucide-react)
npm install react-native-vector-icons

# iOS specific
cd ios && pod install && cd ..
```

## Stap 3: Native App Blocking Dependencies

### iOS (Family Controls)
```bash
# Add to Podfile
pod 'FamilyControls'

# In Xcode:
# 1. Enable "Family Controls" capability
# 2. Add usage description to Info.plist:
#    NSFamilyControlsUsageDescription = "Get Focused gebruikt schermtijd om afleidende apps te blokkeren tijdens focus sessies"
```

### Android (Usage Stats + Accessibility)
```bash
# Add to android/app/src/main/AndroidManifest.xml:
<uses-permission android:name="android.permission.PACKAGE_USAGE_STATS" />
<uses-permission android:name="android.permission.BIND_ACCESSIBILITY_SERVICE" />

# Create native module for app blocking
# See: android/app/src/main/java/com/getfocused/AppBlockingModule.java
```

## Stap 4: Code Migratie

### UI Components Aanpassen

**Van:**
```tsx
<div className="...">
```

**Naar:**
```tsx
<View style={styles.container}>
```

**Tailwind vervangen door StyleSheet:**
```tsx
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  gradient: {
    background: 'linear-gradient(to right, #7C3AED, #6366F1)', // Use react-native-linear-gradient
  }
});
```

### localStorage → AsyncStorage

**Van:**
```typescript
localStorage.setItem('key', 'value');
const value = localStorage.getItem('key');
```

**Naar:**
```typescript
import AsyncStorage from '@react-native-async-storage/async-storage';

await AsyncStorage.setItem('key', 'value');
const value = await AsyncStorage.getItem('key');
```

## Stap 5: Native App Blocking Implementatie

### iOS Implementation (Swift)

Maak `ios/GetFocused/AppBlockingModule.swift`:

```swift
import FamilyControls
import ManagedSettings

@objc(AppBlockingModule)
class AppBlockingModule: NSObject {
  
  private let store = ManagedSettingsStore()
  
  @objc
  func requestAuthorization(_ resolve: @escaping RCTPromiseResolveBlock,
                           rejecter reject: @escaping RCTPromiseRejectBlock) {
    Task {
      do {
        try await AuthorizationCenter.shared.requestAuthorization(for: .individual)
        resolve(true)
      } catch {
        reject("AUTH_ERROR", "Failed to authorize", error)
      }
    }
  }
  
  @objc
  func blockApps(_ packageNames: [String],
                resolver resolve: @escaping RCTPromiseResolveBlock,
                rejecter reject: @escaping RCTPromiseRejectBlock) {
    // Convert package names to application tokens
    // Block apps using ManagedSettingsStore
    store.shield.applications = getApplicationTokens(from: packageNames)
    resolve(true)
  }
  
  @objc
  func unblockApps(_ resolve: @escaping RCTPromiseResolveBlock,
                  rejecter reject: @escaping RCTPromiseRejectBlock) {
    store.shield.applications = nil
    resolve(true)
  }
}
```

### Android Implementation (Kotlin)

Maak `android/app/src/main/java/com/getfocused/AppBlockingModule.kt`:

```kotlin
package com.getfocused

import android.app.usage.UsageStatsManager
import android.content.Context
import android.accessibilityservice.AccessibilityService
import com.facebook.react.bridge.*

class AppBlockingModule(reactContext: ReactApplicationContext) : 
    ReactContextBaseJavaModule(reactContext) {
  
  override fun getName() = "AppBlockingModule"
  
  @ReactMethod
  fun requestPermissions(promise: Promise) {
    // Request PACKAGE_USAGE_STATS permission
    val intent = Intent(Settings.ACTION_USAGE_ACCESS_SETTINGS)
    currentActivity?.startActivity(intent)
    promise.resolve(true)
  }
  
  @ReactMethod
  fun hasPermissions(promise: Promise) {
    val usageStats = reactApplicationContext
      .getSystemService(Context.USAGE_STATS_SERVICE) as UsageStatsManager
    val hasPermission = usageStats.queryUsageStats(...) != null
    promise.resolve(hasPermission)
  }
  
  @ReactMethod
  fun blockApps(packageNames: ReadableArray, promise: Promise) {
    // Store blocked apps in SharedPreferences
    // AccessibilityService will monitor and block these apps
    val prefs = reactApplicationContext.getSharedPreferences("AppBlocking", Context.MODE_PRIVATE)
    prefs.edit()
      .putStringSet("blocked_apps", packageNames.toArrayList().toSet())
      .apply()
    
    promise.resolve(true)
  }
  
  @ReactMethod
  fun unblockApps(promise: Promise) {
    val prefs = reactApplicationContext.getSharedPreferences("AppBlocking", Context.MODE_PRIVATE)
    prefs.edit().remove("blocked_apps").apply()
    promise.resolve(true)
  }
}
```

### Bridge to React Native

Update `src/services/AppBlockingService.ts`:

```typescript
import { NativeModules, Platform } from 'react-native';

const { AppBlockingModule } = NativeModules;

class AppBlockingService {
  private isNative: boolean = true; // Now always true in RN

  async requestPermissions(): Promise<boolean> {
    try {
      return await AppBlockingModule.requestAuthorization();
    } catch (error) {
      console.error('Permission request failed:', error);
      return false;
    }
  }

  async hasPermissions(): Promise<boolean> {
    return await AppBlockingModule.hasPermissions();
  }

  async startBlocking(): Promise<void> {
    const packageNames = this.getBlockedPackageNames();
    await AppBlockingModule.blockApps(packageNames);
  }

  async stopBlocking(): Promise<void> {
    await AppBlockingModule.unblockApps();
  }
}
```

## Stap 6: App Store Deployment

### iOS App Store

1. **Xcode setup:**
   - Set Team & Bundle Identifier
   - Configure signing certificates
   - Add app icons (1024x1024 + various sizes)

2. **App Store Connect:**
   - Create app listing
   - Screenshots (6.7", 6.5", 5.5")
   - Privacy policy URL
   - Age rating: 4+ (educational)

3. **Submit:**
   ```bash
   cd ios
   xcodebuild archive
   # Upload via Xcode Organizer
   ```

### Google Play Store

1. **Build release:**
   ```bash
   cd android
   ./gradlew bundleRelease
   ```

2. **Google Play Console:**
   - Create app listing
   - Upload AAB file
   - Screenshots (phone + tablet)
   - Privacy policy
   - Content rating: Everyone

3. **Submit for review**

## Stap 7: Testing

### iOS Simulator
```bash
npx react-native run-ios
```

### Android Emulator
```bash
npx react-native run-android
```

### Physical Devices
```bash
# iOS (requires Apple Developer account)
npx react-native run-ios --device "Your iPhone"

# Android
npx react-native run-android --deviceId YOUR_DEVICE_ID
```

## Privacy & Permissions

### iOS Info.plist additions:
```xml
<key>NSFamilyControlsUsageDescription</key>
<string>Get Focused gebruikt schermtijd om afleidende apps te blokkeren tijdens focus sessies, zodat je gefocust kunt blijven op je huiswerk.</string>
```

### Android Manifest additions:
```xml
<uses-permission android:name="android.permission.PACKAGE_USAGE_STATS" />
<uses-permission android:name="android.permission.BIND_ACCESSIBILITY_SERVICE" />
```

## Belangrijke Verschillen Web vs Native

| Feature | Web | React Native |
|---------|-----|--------------|
| Styling | Tailwind CSS | StyleSheet API |
| Storage | localStorage | AsyncStorage |
| Icons | lucide-react | react-native-vector-icons |
| Navigation | State-based | React Navigation |
| App Blocking | ❌ Not possible | ✅ Native APIs |
| Notifications | Web notifications | react-native-push-notification |
| Background tasks | Limited | Full support |

## Geschatte Tijdsinvestering

- **Setup & Dependencies:** 2-4 uur
- **UI Migratie:** 8-12 uur
- **Native App Blocking:** 16-24 uur (iOS + Android)
- **Testing:** 8-12 uur
- **App Store Setup:** 4-6 uur

**Totaal: 38-58 uur** voor volledige native implementatie

## Volgende Stappen

1. ✅ Code is voorbereid met interfaces
2. ⏭️ React Native project opzetten
3. ⏭️ UI componenten converteren
4. ⏭️ Native modules implementeren
5. ⏭️ Testen op echte devices
6. ⏭️ App Store submission

## Hulpbronnen

- [React Native Docs](https://reactnative.dev/)
- [iOS Family Controls](https://developer.apple.com/documentation/familycontrols)
- [Android UsageStatsManager](https://developer.android.com/reference/android/app/usage/UsageStatsManager)
- [React Native AsyncStorage](https://react-native-async-storage.github.io/async-storage/)
