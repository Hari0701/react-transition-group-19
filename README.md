# react-transition-group-19

A drop-in replacement for [react-transition-group](https://github.com/reactjs/react-transition-group) that works with React 19 without `nodeRef` (and with React 16.6 to 18).

On React 19, react-transition-group crashes with `findDOMNode is not a function` unless every transition is given a `nodeRef`. This one doesn't.

## What's new

Compared with `react-transition-group` 4.4.5:

- Works with React 19 when `nodeRef` is not passed.
- Types are installed with the package.

```bash
npm install react-transition-group-19
```

```jsx
import { CSSTransition, TransitionGroup } from 'react-transition-group-19';

<TransitionGroup>
  {items.map((item) => (
    <CSSTransition key={item.id} classNames="fade" timeout={200}>
      <li>{item.name}</li>
    </CSSTransition>
  ))}
</TransitionGroup>;
```

## Moving from react-transition-group

Change the import. Components, props and class names are the same, and so are paths like `react-transition-group-19/CSSTransition`. Types are included.

If the import is inside another library you can't edit, alias it instead. With npm:

```json
"overrides": {
  "react-transition-group": "npm:react-transition-group-19@^1.0.0"
}
```

## How it works

It is the original 4.4.5 code with one change. Where React has `findDOMNode` (up to 18) it is used as before. React 19 has no public replacement, so there this package reads React's internal tree. A future React release could change that. For new code, passing `nodeRef` avoids it entirely.

## License

BSD-3-Clause, as the original. Based on react-transition-group by the React Community.
