import React from 'react';
import { fireEvent, render, screen, waitForElementToBeRemoved, within } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import store from './store';
import App from './App';

function renderWithProviders(initialRoute = '/Portfolio') {
  return render(
    <Provider store={store}>
      <MotionConfig reducedMotion="always">
        <MemoryRouter initialEntries={[initialRoute]}>
          <App />
        </MemoryRouter>
      </MotionConfig>
    </Provider>
  );
}

describe('Portfolio App', () => {
  test('renders home view with Kaushik Vishwakarma and Samsung highlight', () => {
    renderWithProviders('/Portfolio');
    expect(screen.getByRole('heading', { name: /Kaushik Vishwakarma/i })).toBeInTheDocument();
    expect(screen.getByText(/Samsung India Electronics/i)).toBeInTheDocument();
  });

  test('renders dedicated Research publications view', () => {
    renderWithProviders('/Portfolio/research');
    expect(screen.getByRole('heading', { name: /Select-and-Fill/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /ScoliGaitX/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Cassava Leaf Disease/i })).toBeInTheDocument();
  });

  test('filters Work projects, opens modal, and closes via Close button', async () => {
    renderWithProviders('/Portfolio/works');
    const distTab = screen.getByRole('tab', { name: /Distributed Systems/i });
    fireEvent.click(distTab);
    expect(await screen.findByText(/TaskMesh/i)).toBeInTheDocument();

    fireEvent.click(screen.getByText(/TaskMesh/i));
    expect(await screen.findByRole('dialog')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /^Close$/i }));
    await waitForElementToBeRemoved(() => screen.queryByRole('dialog'));
  });

  test('navigates to Contact via navbar link', async () => {
    renderWithProviders('/Portfolio/works');
    fireEvent.click(screen.getByRole('menuitem', { name: /Contact/i }));
    expect(await screen.findByRole('button', { name: /Send Message/i })).toBeInTheDocument();
  });

  test('renders Experience timeline and switches companies', async () => {
    renderWithProviders('/Portfolio/experience');
    expect(screen.getByText(/Knox Claw ReAct Harness/i)).toBeInTheDocument();
    fireEvent.click(screen.getByText(/Google Summer of Code/i));
    expect(
      await screen.findByText(/CUPS 3.x Migration Compatibility/i)
    ).toBeInTheDocument();
  });

  test('opens mobile experience modal with bottom-right close button when stacked', async () => {
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = (query) => ({
      matches: query === '(max-width: 960px)',
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    });

    try {
      renderWithProviders('/Portfolio/experience');
      fireEvent.click(screen.getByText(/Google Summer of Code/i));
      const dialog = await screen.findByRole('dialog', {
        name: /Google Summer of Code/i,
      });
      expect(dialog).toBeInTheDocument();

      fireEvent.click(
        within(dialog).getByRole('button', { name: /Close experience details/i })
      );
      await waitForElementToBeRemoved(() =>
        screen.queryByRole('dialog', { name: /Google Summer of Code/i })
      );
    } finally {
      window.matchMedia = originalMatchMedia;
    }
  });

  test('renders About and Contact views cleanly', () => {
    renderWithProviders('/Portfolio/about');
    expect(
      screen.getByRole('heading', { name: /Indian Institute of Technology \(IIT\), Mandi/i })
    ).toBeInTheDocument();

    renderWithProviders('/Portfolio/contact');
    expect(screen.getByRole('button', { name: /Send Message/i })).toBeInTheDocument();
  });

  test('opens Quick Command Palette and filters results', async () => {
    renderWithProviders('/Portfolio');
    fireEvent.click(screen.getByRole('button', { name: /Open quick search/i }));
    const dialog = await screen.findByRole('dialog', { name: /Quick Command Search/i });
    const searchInput = within(dialog).getByPlaceholderText(/Search pages, projects/i);
    fireEvent.change(searchInput, { target: { value: 'ScoliGaitX' } });
    expect(await within(dialog).findByText(/IEEE\/CVF WACV 2026/i)).toBeInTheDocument();
  });
});
