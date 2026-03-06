#!/bin/bash
set -e

# Target directory for the custom wrapper
TARGET_DIR="$HOME/.opencode/bin"
mkdir -p "$TARGET_DIR"

WRAPPER_PATH="$TARGET_DIR/opencode"

# The literal content of the wrapper script
cat << 'EOF' > "$WRAPPER_PATH"
#!/bin/bash
export OPENCODE_CUSTOM_VERSION="1.2.18-pane-isolated"
bun run --cwd /home/cleber_rodrigues/softwares/AI/opencode/packages/opencode --conditions=browser src/index.ts "$@"
EOF

# Make it executable
chmod +x "$WRAPPER_PATH"
echo "✅ Custom OpenCode successfully installed to $WRAPPER_PATH"
echo "You can now run 'opencode --version' to test it."
