import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

afterEach(() => window.history.replaceState({}, '', '/'));

test('home shows cloud coursework and working section destinations', () => {
  render(<App />);
  expect(screen.getByText(/I'm Hunter Potter/i)).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Deploying CougarCalc on AWS/i })).toBeInTheDocument();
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

test('projects with multiple screenshots show one image at a time and wrap around', () => {
  window.history.replaceState({}, '', '/projects');
  render(<App />);
  const intexCard = screen.getByRole('button', { name: /Intex · Solomon Rise & Care/i });
  expect(intexCard.querySelector('img')).toHaveAttribute('src', '/Intex.png');
  const cougarCalcCard = screen.getByRole('button', { name: /^Course project CougarCalc\b/i });
  expect(cougarCalcCard.querySelector('img')).toHaveAttribute('src', '/cougarCalc.png');

  fireEvent.click(intexCard);
  const dialog = screen.getByRole('dialog');
  expect(dialog).toHaveTextContent(/review access requests, set up accounts, and assign roles/i);
  expect(dialog).toHaveTextContent(/Gemini API/i);
  const gallery = within(dialog).getByRole('region', { name: 'Screenshots' });
  const slides = within(gallery);
  const next = slides.getByRole('button', { name: 'Next screenshot' });
  const previous = slides.getByRole('button', { name: 'Previous screenshot' });
  expect(slides.getByRole('img')).toHaveAttribute('src', '/Intex.png');
  fireEvent.click(next);
  expect(slides.getByRole('img')).toHaveAttribute('src', '/Intex2.png');
  expect(slides.getByRole('status')).toHaveTextContent('2 / 6');
  fireEvent.click(previous);
  fireEvent.click(previous);
  expect(slides.getByRole('img')).toHaveAttribute('src', '/IntexMobile.png');
  fireEvent.click(next);
  expect(slides.getByRole('img')).toHaveAttribute('src', '/Intex.png');

  fireEvent.keyDown(document, { key: 'Escape' });
  const gatherCard = screen.getByRole('button', { name: /Gather · Local events/i });
  expect(gatherCard.querySelector('img')).toHaveAttribute('src', '/gather-discover.jpg');
  fireEvent.click(gatherCard);
  const gatherSlides = within(within(screen.getByRole('dialog')).getByRole('region', { name: 'Screenshots' }));
  expect(gatherSlides.getByRole('img')).toHaveAttribute('src', '/gather-discover.jpg');
  fireEvent.click(gatherSlides.getByRole('button', { name: 'Next screenshot' }));
  expect(gatherSlides.getByRole('img')).toHaveAttribute('src', '/gather-events.jpg');

  fireEvent.keyDown(document, { key: 'Escape' });
  fireEvent.click(cougarCalcCard);
  expect(within(screen.getByRole('dialog')).queryByRole('button', { name: 'Next screenshot' })).not.toBeInTheDocument();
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
