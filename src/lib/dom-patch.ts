// Google Translate wraps text nodes in <font> elements, so React later calls removeChild /
// insertBefore with a node whose parent has changed and crashes the page. This inline script
// runs in <head>, before hydration, and turns those calls into no-ops instead of throwing.
export const DOM_PATCH_SCRIPT = `(function () {
  if (typeof Node !== "function" || !Node.prototype) return;
  var originalRemoveChild = Node.prototype.removeChild;
  Node.prototype.removeChild = function (child) {
    if (child.parentNode !== this) return child;
    return originalRemoveChild.apply(this, arguments);
  };
  var originalInsertBefore = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function (newNode, referenceNode) {
    if (referenceNode && referenceNode.parentNode !== this) return newNode;
    return originalInsertBefore.apply(this, arguments);
  };
})();`;
