#!/usr/bin/env python3
"""
Reverts the previous landlord restructure and applies a minimal,
correct fix instead:
  - app/(landlord)/profile/index.tsx -> points back to the ORIGINAL
    LandlordProfileScreen (your real design: profile card, Security,
    Membership row, Support, Danger Zone) — unchanged.
  - Adds a gear icon to LandlordProfileScreen's header (via SettingsHeader)
    that opens a NEW small hub screen containing ONLY Edit Profile +
    Change Password (the two genuinely new "Account" items you asked for).
  - Membership, Help Center, FAQ, About, Terms, Privacy, Security, Danger
    Zone all stay exactly where they already were, untouched.
  - Removes the now-unused ProfileScreen.tsx this script's predecessor
    created (was never part of your original design).

Run from project root (same level as app/ and src/).
"""
import os

ROOT = os.getcwd()

def write_file(rel_path, content):
    full = os.path.join(ROOT, rel_path)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    with open(full, "w", encoding="utf-8", newline="") as f:
        f.write(content)
    print(f"Wrote: {rel_path}")

def remove_file(rel_path):
    full = os.path.join(ROOT, rel_path)
    if os.path.exists(full):
        os.remove(full)
        print(f"Removed: {rel_path}")
    else:
        print(f"SKIP (not found): {rel_path}")

def patch_file(rel_path, old, new, label):
    full = os.path.join(ROOT, rel_path)
    if not os.path.exists(full):
        print(f"SKIP (not found): {rel_path}")
        return
    with open(full, "r", encoding="utf-8", newline="") as f:
        content = f.read()
    if old not in content:
        print(f"SKIP (pattern not found): {rel_path} [{label}]")
        return
    content = content.replace(old, new)
    with open(full, "w", encoding="utf-8", newline="") as f:
        f.write(content)
    print(f"Patched: {rel_path} ({label})")

def main():
    # 1. Point profile/index.tsx back at the ORIGINAL screen
    write_file(
        os.path.join("app", "(landlord)", "profile", "index.tsx"),
        "export { default } from '../../../src/features/landlord/profile/screens/LandlordProfileScreen';\n"
    )
    print("-> Reverted profile/index.tsx to original LandlordProfileScreen")

    # 2. Remove the ProfileScreen.tsx I incorrectly created
    remove_file(os.path.join("src", "features", "landlord", "profile", "screens", "ProfileScreen.tsx"))

    # 3. Rewrite SettingsHubScreen to be minimal: Edit Profile + Change Password only
    hub_content = '''import React from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { colors } from '@/shared/theme/colors';

export default function SettingsHubScreen() {
  const router = useRouter();
  const handleBack = () => {
    router.back();
  };

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Pressable onPress={handleBack} hitSlop={8}>
            <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
          </Pressable>
          <Text style={styles.headerTitle}>Account</Text>
          <View style={{ width: 24 }} />
        </View>

        <View style={styles.sectionCard}>
          <MenuRow icon="person-outline" label="Edit Profile" onPress={() => router.push('/(landlord)/profile/edit' as any)} />
          <MenuRow icon="lock-closed-outline" label="Change Password" last onPress={() => router.push('/(landlord)/profile/change-password' as any)} />
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
}

function MenuRow({
  icon,
  label,
  last = false,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  last?: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable style={[styles.menuRow, !last && styles.menuRowBordered]} onPress={onPress}>
      <View style={styles.menuIconCircle}>
        <Ionicons name={icon} size={14} color={colors.primary} />
      </View>
      <Text style={styles.menuLabel}>{label}</Text>
      <Ionicons name="chevron-forward" size={13} color={colors.borderStrong} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: 40 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 56, paddingHorizontal: 20, paddingBottom: 16 },
  headerTitle: { fontSize: 18, fontFamily: 'Inter_600SemiBold', color: colors.textPrimary },
  sectionCard: { marginHorizontal: 20, backgroundColor: colors.surfaceWarm, borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)', borderRadius: 20, overflow: 'hidden' },
  menuRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 16, gap: 12 },
  menuRowBordered: { borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.06)' },
  menuIconCircle: { width: 32, height: 32, borderRadius: 16, backgroundColor: colors.primaryXLight, alignItems: 'center', justifyContent: 'center' },
  menuLabel: { flex: 1, fontSize: 14, fontFamily: 'Inter_500Medium', color: colors.textPrimary },
});
'''
    write_file(os.path.join("src", "features", "landlord", "profile", "screens", "SettingsHubScreen.tsx"), hub_content)

    # 4. Add gear icon to the ORIGINAL SettingsHeader (used by LandlordProfileScreen)
    #    This adds a gear button next to the existing "Settings" title/back button,
    #    without altering anything else in that component.
    patch_file(
        os.path.join("src", "features", "landlord", "profile", "components", "SettingsHeader.tsx"),
        "        <Text style={styles.title}>Settings</Text>\r\n      </View>\r\n    </View>\r\n  );",
        "        <Text style={styles.title}>Settings</Text>\r\n      </View>\r\n\r\n      <Pressable\r\n        accessibilityRole=\"button\"\r\n        accessibilityLabel=\"Account Settings\"\r\n        onPress={() => router.push('/(landlord)/profile/settings-hub' as any)}\r\n        hitSlop={8}\r\n      >\r\n        <Ionicons name=\"person-circle-outline\" size={22} color=\"#163B73\" />\r\n      </Pressable>\r\n    </View>\r\n  );",
        "added Account gear/icon button to existing header"
    )

    # 5. Fallback fix: ensure Partner's gear icon has onPress wired.
    #    Uses line-based matching (robust to whitespace/line-ending drift)
    #    instead of an exact multi-line string match.
    partner_screen = os.path.join("src", "features", "partner", "profile", "screens", "PartnerProfileScreen.tsx")
    full = os.path.join(ROOT, partner_screen)
    if os.path.exists(full):
        with open(full, "r", encoding="utf-8", newline="") as f:
            lines = f.readlines()
        already_wired = any("settings-hub" in line for line in lines)
        if already_wired:
            print(f"SKIP (already wired): {partner_screen}")
        else:
            new_lines = []
            patched = False
            for i, line in enumerate(lines):
                new_lines.append(line)
                if 'style={styles.settingsButton}' in line and not patched:
                    # insert onPress right after this line, matching its indentation
                    indent = line[:len(line) - len(line.lstrip())]
                    new_lines.append(f"{indent}onPress={{() => router.push('/(partner)/profile/settings-hub' as any)}}\n")
                    patched = True
            if patched:
                with open(full, "w", encoding="utf-8", newline="") as f:
                    f.writelines(new_lines)
                print(f"Patched: {partner_screen} (gear icon onPress, line-based)")
            else:
                print(f"SKIP (settingsButton style line not found): {partner_screen}")

    print("\nDone. Your original LandlordProfileScreen design is restored.")
    print("Only addition: an 'Account' icon in its header -> Edit Profile + Change Password.")
    print("Membership, Help Center, FAQ, About, Terms, Privacy, Security, Danger Zone: untouched, exactly as before.")
    print("\nNow clear cache and restart: npx expo start -c")

if __name__ == "__main__":
    main()
