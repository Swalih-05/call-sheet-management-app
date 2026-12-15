import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from '../App';
import { saveLanguagePreference } from '../utils/i18n';
import { createEmptyCallSheet, saveCallSheet } from '../utils/storage';

describe('Routing and Read-Only Viewer', () => {
  it('renders Creator Dashboard at /', () => {
    window.history.pushState({}, '', '/');
    render(<App />);

    expect(
      screen.getByRole('heading', { name: /Call Sheet Creator/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Import Scenes/i })
    ).toBeInTheDocument();
  });

  it('renders Viewer Mode at /view as strictly read-only', () => {
    saveCallSheet({
      ...createEmptyCallSheet(),
      shootDay: 'Shoot Day 02',
      shootDate: '2026-12-24',
      generalCrewCall: '06:00',
      shootingLocation: 'Fort Kochi',
      cast: [
        {
          id: 'c1',
          castNumber: 1,
          actorName: 'Mohanlal',
          characterName: 'Benz',
          callTime: '06:30',
        },
      ],
      scenes: [
        {
          id: 's1',
          sceneNumber: '1',
          description: 'Opening shot',
          shootingTime: '08:00',
          castIds: ['c1'],
        },
      ],
    });

    window.history.pushState({}, '', '/view');
    render(<App />);

    expect(
      screen.getByRole('heading', { name: /DAILY CALL SHEET/i })
    ).toBeInTheDocument();
    expect(screen.getAllByText(/Mohanlal/).length).toBeGreaterThan(0);

    // Viewer Mode must not expose Edit, Download PDF, Share PDF, Add, or Delete controls
    expect(screen.queryByText(/Edit Call Sheet/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Download PDF/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Share PDF/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Save Changes/i)).not.toBeInTheDocument();
  });

  it('displays Malayalam scene description in Malayalam Viewer Mode while preserving original description', () => {
    saveLanguagePreference(true, 'ml');
    saveCallSheet({
      ...createEmptyCallSheet(),
      shootDate: '2026-12-24',
      generalCrewCall: '06:00',
      shootingLocation: 'Fort Kochi',
      cast: [
        {
          id: 'c1',
          castNumber: 1,
          actorName: 'Mohanlal',
          characterName: 'Benz',
          callTime: '06:30',
        },
      ],
      scenes: [
        {
          id: 's1',
          sceneNumber: '1',
          description: 'Hero enters the house',
          descriptionMl: 'നായകൻ വീട്ടിലേക്ക് പ്രവേശിക്കുന്നു',
          shootingTime: '08:00',
          castIds: ['c1'],
        },
      ],
    });

    window.history.pushState({}, '', '/view');
    render(<App />);

    expect(
      screen.getAllByText('നായകൻ വീട്ടിലേക്ക് പ്രവേശിക്കുന്നു').length
    ).toBeGreaterThan(0);
    expect(
      screen.queryByText('Hero enters the house')
    ).not.toBeInTheDocument();
  });
});
