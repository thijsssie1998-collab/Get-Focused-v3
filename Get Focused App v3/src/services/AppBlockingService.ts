/**
 * App Blocking Service
 *
 * Web Implementation: Placeholder/mock
 * Native Implementation (iOS): Family Controls Framework
 * Native Implementation (Android): UsageStatsManager + AccessibilityService
 */

export interface BlockedApp {
  id: string;
  name: string;
  packageName: string; // Android package name or iOS bundle identifier
  icon?: string;
}

export const COMMON_DISTRACTION_APPS: BlockedApp[] = [
  { id: 'tiktok', name: 'TikTok', packageName: 'com.zhiliaoapp.musically' },
  { id: 'instagram', name: 'Instagram', packageName: 'com.instagram.android' },
  { id: 'snapchat', name: 'Snapchat', packageName: 'com.snapchat.android' },
  { id: 'youtube', name: 'YouTube', packageName: 'com.google.android.youtube' },
  { id: 'twitter', name: 'Twitter/X', packageName: 'com.twitter.android' },
  { id: 'facebook', name: 'Facebook', packageName: 'com.facebook.katana' },
  { id: 'whatsapp', name: 'WhatsApp', packageName: 'com.whatsapp' },
  { id: 'netflix', name: 'Netflix', packageName: 'com.netflix.mediaclient' },
  { id: 'spotify', name: 'Spotify', packageName: 'com.spotify.music' },
  { id: 'games', name: 'Games', packageName: 'games.*' },
];

class AppBlockingService {
  private isNative: boolean = false;
  private blockedApps: Set<string> = new Set();
  private isBlocking: boolean = false;

  constructor() {
    // Check if running in native environment
    // In React Native, you would check: typeof navigator !== 'undefined' && navigator.product === 'ReactNative'
    this.isNative = false;
    this.loadBlockedApps();
  }

  /**
   * Request permissions for app blocking
   * iOS: Request Family Controls authorization
   * Android: Request Usage Stats + Accessibility permissions
   */
  async requestPermissions(): Promise<boolean> {
    if (!this.isNative) {
      console.log('[Web] App blocking requires native app');
      return false;
    }

    // NATIVE IMPLEMENTATION:
    // iOS: await FamilyControls.requestAuthorization()
    // Android: await UsageStats.requestPermission() + AccessibilityService.enable()

    return false;
  }

  /**
   * Check if permissions are granted
   */
  async hasPermissions(): Promise<boolean> {
    if (!this.isNative) {
      return false;
    }

    // NATIVE IMPLEMENTATION:
    // iOS: return await FamilyControls.authorizationStatus() === 'authorized'
    // Android: return await UsageStats.hasPermission() && AccessibilityService.isEnabled()

    return false;
  }

  /**
   * Get list of apps to block during focus sessions
   */
  getBlockedApps(): string[] {
    return Array.from(this.blockedApps);
  }

  /**
   * Set apps to block during focus sessions
   */
  setBlockedApps(appIds: string[]): void {
    this.blockedApps = new Set(appIds);
    this.saveBlockedApps();
  }

  /**
   * Add app to block list
   */
  addBlockedApp(appId: string): void {
    this.blockedApps.add(appId);
    this.saveBlockedApps();
  }

  /**
   * Remove app from block list
   */
  removeBlockedApp(appId: string): void {
    this.blockedApps.delete(appId);
    this.saveBlockedApps();
  }

  /**
   * Start blocking apps
   */
  async startBlocking(): Promise<void> {
    if (!this.isNative) {
      console.log('[Web] Starting app blocking (mock)');
      this.isBlocking = true;
      return;
    }

    const hasPerms = await this.hasPermissions();
    if (!hasPerms) {
      throw new Error('App blocking permissions not granted');
    }

    this.isBlocking = true;

    // NATIVE IMPLEMENTATION:
    // Get package names for blocked apps
    const packageNames = Array.from(this.blockedApps).map(id => {
      const app = COMMON_DISTRACTION_APPS.find(a => a.id === id);
      return app?.packageName;
    }).filter(Boolean);

    // iOS: Use DeviceActivityMonitor to block apps
    // await FamilyControls.blockApps(packageNames)

    // Android: Use AccessibilityService to monitor and block
    // await AppBlocker.startBlocking(packageNames)

    console.log('[Native] Blocking apps:', packageNames);
  }

  /**
   * Stop blocking apps
   */
  async stopBlocking(): Promise<void> {
    if (!this.isNative) {
      console.log('[Web] Stopping app blocking (mock)');
      this.isBlocking = false;
      return;
    }

    this.isBlocking = false;

    // NATIVE IMPLEMENTATION:
    // iOS: await FamilyControls.unblockApps()
    // Android: await AppBlocker.stopBlocking()

    console.log('[Native] Stopped blocking apps');
  }

  /**
   * Check if currently blocking
   */
  isCurrentlyBlocking(): boolean {
    return this.isBlocking;
  }

  /**
   * Get all installed distracting apps (native only)
   */
  async getInstalledDistractingApps(): Promise<BlockedApp[]> {
    if (!this.isNative) {
      // Return mock data for web
      return COMMON_DISTRACTION_APPS;
    }

    // NATIVE IMPLEMENTATION:
    // iOS: Query installed apps and filter against COMMON_DISTRACTION_APPS
    // Android: Use PackageManager to get installed apps

    return COMMON_DISTRACTION_APPS;
  }

  private loadBlockedApps(): void {
    const stored = localStorage.getItem('blockedApps');
    if (stored) {
      this.blockedApps = new Set(JSON.parse(stored));
    } else {
      // Default: block common distracting apps
      this.blockedApps = new Set(['tiktok', 'instagram', 'snapchat', 'youtube']);
    }
  }

  private saveBlockedApps(): void {
    localStorage.setItem('blockedApps', JSON.stringify(Array.from(this.blockedApps)));
  }
}

// Singleton instance
export const appBlockingService = new AppBlockingService();
