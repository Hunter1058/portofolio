import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

afterEach(() => window.history.replaceState({}, '', '/'));

test('home shows cloud coursework and working section destinations', () => {
  render(<App />);
  expect(screen.getByText(/I'm Hunter Potter/i)).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /From application to cloud deployment/i })).toBeInTheDocument();
  expect(screen.getByRole('img', { name: 'Portrait of Hunter Potter' })).toHaveAttribute('src', '/HunterPotter.PNG');
  ['work', 'story', 'contact'].forEach((id) => expect(document.getElementById(id)).not.toBeNull());
});

test('about page shows Hunter portrait', () => {
  window.history.replaceState({}, '', '/about');
  render(<App />);
  expect(screen.getByRole('img', { name: 'Portrait of Hunter Potter' })).toHaveAttribute('src', '/HunterPotter.PNG');
});

test('catalog consolidates alumni work and opens accessible AWS details', () => {
  window.history.replaceState({}, '', '/projects');
  render(<App />);
  expect(screen.getAllByRole('button', { name: /Alumni Tools Site/i })).toHaveLength(1);
  expect(screen.queryByText('Real-time chapter tracking')).not.toBeInTheDocument();
  const card = screen.getByRole('button', { name: /AWS application deployment/i });
  card.focus();
  fireEvent.click(card);
  expect(screen.getByRole('dialog')).toHaveTextContent(/RDS PostgreSQL/);
  expect(screen.getByRole('button', { name: 'Close project details' })).toHaveFocus();
  expect(document.body.style.overflow).toBe('hidden');
  fireEvent.keyDown(document, { key: 'Escape' });
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(card).toHaveFocus();
  expect(document.body.style.overflow).toBe('');
});

test('catalog shows Intex and CougarCalc screenshots and highlights Intex features', () => {
  window.history.replaceState({}, '', '/projects');
  render(<App />);
  const intexCard = screen.getByRole('button', { name: /Intex · Solomon Rise & Care/i });
  expect(intexCard.querySelector('img')).toHaveAttribute('src', '/Intex.png');
  expect(screen.getByRole('button', { name: /CougarCalc/i }).querySelector('img')).toHaveAttribute('src', '/cougarCalc.png');

  fireEvent.click(intexCard);
  const dialog = screen.getByRole('dialog');
  expect(dialog).toHaveTextContent(/building user management and permissions/i);
  expect(dialog).toHaveTextContent(/Gemini API/i);
  expect(screen.getByAltText('Admin user management screen showing roles and account permissions')).toBeInTheDocument();
});

test('resume includes education, AWS coursework, and volunteer experience', () => {
  window.history.replaceState({}, '', '/experience');
  render(<App />);
  expect(screen.getByText(/GPA 3.80/)).toBeInTheDocument();
  expect(screen.getByText(/AWS Cloud Infrastructure \(IS 404\)/)).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Volunteer Representative' })).toBeInTheDocument();
});

test('catalog search finds projects by technology and shows empty results', () => {
  window.history.replaceState({}, '', '/projects');
  render(<App />);
  const search = screen.getByRole('searchbox', { name: 'Search projects' });
  fireEvent.change(search, { target: { value: 'Cheerio' } });
  expect(screen.getByRole('button', { name: /Gather/ })).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: /Alumni Tools Site/ })).not.toBeInTheDocument();
  fireEvent.change(search, { target: { value: 'no such project' } });
  expect(screen.getByText(/No matching projects/)).toBeInTheDocument();
});
