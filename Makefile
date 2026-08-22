UUID := static-workspace-background@CleoMenezesJr.github.io
SRC := extension.js bounce.js prefs.js metadata.json
SCHEMA_DIR := schemas
DEST := $(HOME)/.local/share/gnome-shell/extensions/$(UUID)

.PHONY: install uninstall

install:
	@mkdir -p "$(DEST)/$(SCHEMA_DIR)"
	@cp -f $(SRC) "$(DEST)"
	@cp -f $(SCHEMA_DIR)/*.xml "$(DEST)/$(SCHEMA_DIR)"
	@glib-compile-schemas "$(DEST)/$(SCHEMA_DIR)"
	@echo "Installed: $(DEST)"

uninstall:
	@rm -rf "$(DEST)"