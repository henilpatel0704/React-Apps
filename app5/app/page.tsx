import type { ReactNode } from 'react';

const Para = ({ children }: { children: ReactNode }) => (
  <p style={{ color: 'blue' }}>{children}</p>
);

export default function App() {
  return (
    <div>
      <h1>Styling</h1>
      <p style={{ color: 'green' }}>Inline styled</p>
      <p className="external">Externally styled</p>
      <Para>Internal styled component</Para>
      <a href="https://github.com/css-modules/css-modules">and many more...</a>
    </div>
  );
}
