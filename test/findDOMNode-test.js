import React from 'react';
import ReactDOM from 'react-dom';
import { render, act } from './utils';
import { findHostNode } from '../src/utils/findDOMNode';

// Where React still has findDOMNode, the two must agree
function check(instance, expected) {
  expect(findHostNode(instance)).toBe(expected);
  if (ReactDOM.findDOMNode) expect(ReactDOM.findDOMNode(instance)).toBe(expected);
}

class Host extends React.Component {
  render() {
    return this.props.children;
  }
}

let setTag;
function Swap() {
  const [tag, set] = React.useState('a');
  setTag = set;
  if (tag === null) return null;
  return React.createElement(tag, { key: tag });
}

it('follows a child that replaces its own root node', () => {
  const ref = React.createRef();
  const { container } = render(
    <div>
      <Host ref={ref}>
        <Swap />
        <footer />
      </Host>
    </div>
  );
  const root = container.firstChild;

  for (const tag of ['a', 'b', null, 'i', 'u', null, 'a']) {
    act(() => setTag(tag));
    check(ref.current, root.firstChild);
  }
});

it('stays correct across re-renders of the owner', () => {
  const ref = React.createRef();
  const tree = (tag) => (
    <div>
      <span />
      <Host ref={ref}>{React.createElement(tag, { key: tag })}</Host>
    </div>
  );
  const { container, rerender } = render(tree('a'));

  for (const tag of ['b', 'i', 'i', 'u']) {
    rerender(tree(tag));
    check(ref.current, container.firstChild.lastChild);
  }
});

it('returns text nodes and null, and looks into portals', () => {
  const ref = React.createRef();
  const portalTarget = document.createElement('div');
  const { container, rerender } = render(
    <div>
      <Host ref={ref}>text</Host>
    </div>
  );
  check(ref.current, container.firstChild.firstChild);

  rerender(
    <div>
      <Host ref={ref}>{null}</Host>
    </div>
  );
  check(ref.current, null);

  rerender(
    <div>
      <Host ref={ref}>
        {ReactDOM.createPortal(<b />, portalTarget)}
        <i />
      </Host>
    </div>
  );
  check(ref.current, portalTarget.firstChild);
});
