import ReactDOM from 'react-dom';

// The fiber of `instance` that is on screen now. An instance keeps a pointer to
// one of its two fibers, not necessarily the current one, so walk down from the
// root along the same path.
function currentFiber(fiber) {
  const path = [];
  while (fiber.return) {
    path.push(fiber);
    fiber = fiber.return;
  }

  let current = fiber.stateNode.current;
  for (let i = path.length - 1; current && i >= 0; i--) {
    let child = current.child;
    while (child && child !== path[i] && child !== path[i].alternate) {
      child = child.sibling;
    }
    current = child;
  }
  return current;
}

// The first DOM node inside a fiber. Like findDOMNode, this looks into portals.
function firstHostNode(fiber) {
  if (fiber.stateNode && fiber.stateNode.nodeType) return fiber.stateNode;

  for (let child = fiber.child; child; child = child.sibling) {
    const node = firstHostNode(child);
    if (node) return node;
  }
  return null;
}

// React 19 removed `ReactDOM.findDOMNode` and has no public replacement, so
// there this reads React's internal tree.
export function findHostNode(instance) {
  const fiber = instance._reactInternals && currentFiber(instance._reactInternals);
  return fiber ? firstHostNode(fiber) : null;
}

export default function findDOMNode(instance) {
  return ReactDOM.findDOMNode
    ? ReactDOM.findDOMNode(instance)
    : findHostNode(instance);
}
