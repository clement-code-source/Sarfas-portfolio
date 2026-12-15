import { render, screen, fireEvent, within } from '@testing-library/react';
import App from './App';

test('every nav link points at a section that exists', () => {
  const { container } = render(<App />);
  const links = within(screen.getByRole('navigation', { name: 'Main' })).getAllByRole('link');
  expect(links).toHaveLength(5);
  links.forEach((link) => {
    expect(container.querySelector(link.getAttribute('href'))).toBeInTheDocument();
  });
});

test('arrow keys move between tools and update the panel', () => {
  render(<App />);
  fireEvent.keyDown(screen.getByRole('tab', { name: /photoshop/i }), { key: 'ArrowDown' });
  expect(screen.getByRole('tab', { name: /illustrator/i })).toHaveFocus();
  expect(screen.getByRole('tabpanel')).toHaveTextContent('Adobe Illustrator');
});

test('the page never blocks wheel scrolling', () => {
  render(<App />);
  const event = new WheelEvent('wheel', { deltaY: 120, bubbles: true, cancelable: true });
  document.body.dispatchEvent(event);
  expect(event.defaultPrevented).toBe(false);
});

test('filtering work updates the pressed filter and the count', () => {
  render(<App />);
  expect(screen.getByRole('button', { name: 'Show all 32 pieces' })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Print' }));
  expect(screen.getByRole('button', { name: 'Print' })).toHaveAttribute('aria-pressed', 'true');
  expect(screen.queryByRole('button', { name: /show all/i })).not.toBeInTheDocument();
});
