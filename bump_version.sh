#!/bin/bash
set -e

################################
# CONFIG
################################
TYPE=${1:-patch} # patch | minor | major

IOS_FILE="ios/Zenify.xcodeproj/project.pbxproj"
ANDROID_FILE="android/gradle.properties"

echo "🚀 Bumping version ($TYPE)..."

################################
# FUNCTION: bump semver
################################
bump_version() {
  local version=$1
  local type=$2

  if ! [[ "$version" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
    echo "❌ Invalid version format: $version (expected x.y.z)"
    exit 1
  fi

  IFS='.' read -r MAJOR MINOR PATCH <<< "$version"

  case $type in
    patch)
      PATCH=$((PATCH + 1))
      ;;
    minor)
      MINOR=$((MINOR + 1))
      PATCH=0
      ;;
    major)
      MAJOR=$((MAJOR + 1))
      MINOR=0
      PATCH=0
      ;;
    *)
      echo "❌ Invalid bump type: $type (use patch|minor|major)"
      exit 1
      ;;
  esac

  echo "$MAJOR.$MINOR.$PATCH"
}

################################
# ANDROID
################################
echo "🤖 Android"

VERSIONCODE=$(grep "^VERSIONCODE=" "$ANDROID_FILE" | cut -d= -f2)
VERSIONNAME=$(grep "^VERSIONNAME=" "$ANDROID_FILE" | cut -d= -f2)

if ! [[ "$VERSIONCODE" =~ ^[0-9]+$ ]]; then
  echo "❌ VERSIONCODE must be numeric"
  exit 1
fi

NEW_VERSIONCODE=$((VERSIONCODE + 1))
NEW_VERSIONNAME=$(bump_version "$VERSIONNAME" "$TYPE")

perl -pi -e "s/^VERSIONCODE=.*/VERSIONCODE=$NEW_VERSIONCODE/" "$ANDROID_FILE"
perl -pi -e "s/^VERSIONNAME=.*/VERSIONNAME=$NEW_VERSIONNAME/" "$ANDROID_FILE"

echo "✅ Android VERSIONCODE: $VERSIONCODE → $NEW_VERSIONCODE"
echo "✅ Android VERSIONNAME: $VERSIONNAME → $NEW_VERSIONNAME"

################################
# iOS
################################
echo "📱 iOS"

# CURRENT_PROJECT_VERSION (+1)
perl -pi -e '
if (/CURRENT_PROJECT_VERSION = (\d+);/) {
  my $new = $1 + 1;
  s/CURRENT_PROJECT_VERSION = \d+;/CURRENT_PROJECT_VERSION = $new;/;
}
' "$IOS_FILE"

# MARKETING_VERSION (semver bump)
NEW_VERSIONNAME_ESCAPED=$(printf '%s\n' "$NEW_VERSIONNAME" | sed 's/\./\\./g')

perl -pi -e "
s/MARKETING_VERSION = [0-9]+\.[0-9]+\.[0-9]+;/MARKETING_VERSION = $NEW_VERSIONNAME;/g
" "$IOS_FILE"

echo "✅ iOS MARKETING_VERSION → $NEW_VERSIONNAME"
echo "✅ iOS CURRENT_PROJECT_VERSION bumped"

################################
# DONE
################################
echo "🎉 Done! New version: $NEW_VERSIONNAME"