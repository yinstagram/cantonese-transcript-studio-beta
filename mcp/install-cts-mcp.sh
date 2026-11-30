#!/bin/zsh
set -euo pipefail

SOURCE_DIR="${0:A:h}"
DEST_DIR="$HOME/.cts-mcp"
SCRIPT="$SOURCE_DIR/cts-mcp-stdio.py"

[[ -f "$SCRIPT" ]] || { print -u2 "cts-mcp-stdio.py not found beside installer."; exit 1; }

mkdir -p "$DEST_DIR"
chmod 700 "$DEST_DIR"
cp "$SCRIPT" "$DEST_DIR/cts-mcp-stdio.py"
chmod 700 "$DEST_DIR/cts-mcp-stdio.py"

cat > "$DEST_DIR/mcp-client-config.json" <<EOF
{
  "mcpServers": {
    "cts-local": {
      "command": "/usr/bin/python3",
      "args": ["$DEST_DIR/cts-mcp-stdio.py"]
    }
  }
}
EOF
chmod 600 "$DEST_DIR/mcp-client-config.json"

print "Installed: $DEST_DIR/cts-mcp-stdio.py"
print "Client config: $DEST_DIR/mcp-client-config.json"
print "Claude Code example:"
print "claude mcp add --scope user cts-local -- /usr/bin/python3 $DEST_DIR/cts-mcp-stdio.py"
print "Codex config example:"
print '[mcp_servers.cts-local]'
print 'command = "/usr/bin/python3"'
print "args = [\"$DEST_DIR/cts-mcp-stdio.py\"]"
