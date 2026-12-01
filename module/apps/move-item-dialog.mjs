const { HandlebarsApplicationMixin } = foundry.applications.api;

/**
 * Small destination picker for moving an owned inventory item between the
 * character's main inventory and one of its existing containers.
 */
export class HowToBeAHeroMoveItemDialog extends HandlebarsApplicationMixin(foundry.applications.api.ApplicationV2) {
  constructor({ itemName, destinations, onMove } = {}) {
    super();
    this.itemName = itemName ?? "";
    this.destinations = Array.isArray(destinations) ? destinations : [];
    this.onMove = onMove;
  }

  static DEFAULT_OPTIONS = {
    id: "htbah-move-item-dialog",
    tag: "dialog",
    window: {
      title: "HTBAH.MoveItemTitle",
      minimizable: false,
      resizable: false
    },
    position: { width: 620, height: "auto" },
    classes: ["dialog", "how-to-be-a-hero", "htbah-move-item-dialog"],
    actions: {
      cancel: this.prototype._onCancel,
      move: this.prototype._onMove
    }
  };

  static PARTS = {
    form: {
      template: "systems/how-to-be-a-hero/templates/dialogs/move-item-dialog.hbs"
    }
  };

  async _prepareContext() {
    return {
      itemName: this.itemName,
      destinations: this.destinations
    };
  }

  _onRender(context, options) {
    if (this.element && !this.element.open) this.element.showModal();
    this.element?.querySelector('select[name="destinationId"]')?.focus();
  }

  _onCancel(event) {
    event?.preventDefault();
    this.close();
  }

  async _onMove(event) {
    event?.preventDefault();
    const select = this.element?.querySelector('select[name="destinationId"]');
    if (!select || !this.destinations.some(destination => destination.value === select.value)) return;

    const destinationId = select.value;
    try {
      const moved = await this.onMove?.(destinationId);
      if (moved === false) return;
      this.close();
    } catch (error) {
      console.error("HowToBeAHero | Could not move inventory item:", error);
      ui.notifications.error(game.i18n.localize("HTBAH.MoveItemFailed"));
    }
  }

  static show(options = {}) {
    const dialog = new this(options);
    dialog.render(true);
    return dialog;
  }
}
