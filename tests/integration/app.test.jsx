cat > tests/integration/app.test.jsx << 'EOF'
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from '../../src/App';

describe('AI Color App - Integration Tests', () => {
  it('renders the application', () => {
    render(<App />);
    expect(screen.getByText(/AI Color & Pixel Art Studio/i)).toBeInTheDocument();
  });

  it('has mode toggle buttons', () => {
    render(<App />);
    expect(screen.getByText(/Free Draw Mode/i)).toBeInTheDocument();
    expect(screen.getByText(/AI Coloring Book/i)).toBeInTheDocument();
  });
});
EOF