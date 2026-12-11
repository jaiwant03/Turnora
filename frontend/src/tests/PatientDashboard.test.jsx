import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import * as AuthContext from '../context/AuthContext';
import { PatientDashboard } from '../pages/PatientDashboard';
import * as clinicService from '../services/clinicService';
import * as queueService from '../services/queueService';
import * as tokenService from '../services/tokenService';
import { USER_ROLES } from '../utils/constants';

vi.mock('../hooks/useQueueSocket', () => ({
  useQueueSocket: vi.fn()
}));

describe('PatientDashboard', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    vi.spyOn(AuthContext, 'useAuth').mockReturnValue({
      user: { _id: 'p1', name: 'Jane Doe', role: USER_ROLES.PATIENT },
      loading: false,
      logout: vi.fn()
    });
  });

  it('displays error banner when loading clinics fails', async () => {
    vi.spyOn(clinicService, 'fetchClinics').mockRejectedValue(new Error('Network unavailable'));
    vi.spyOn(tokenService, 'fetchMyTokens').mockResolvedValue([]);

    render(
      <MemoryRouter>
        <PatientDashboard />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent('Network unavailable');
    });
  });

  it('renders active token metrics and allows joining an open clinic queue', async () => {
    const mockClinics = [
      {
        _id: 'c1',
        name: 'Harborview Clinic',
        description: 'Primary care clinic',
        address: '100 Harbor Way',
        contactNumber: '555-1010',
        averageServiceMinutes: 10,
        activeQueue: {
          _id: 'q1',
          status: 'OPEN',
          waitingCount: 2,
          estimatedWaitMinutes: 20
        }
      }
    ];

    vi.spyOn(clinicService, 'fetchClinics').mockResolvedValue(mockClinics);
    const fetchTokensSpy = vi
      .spyOn(tokenService, 'fetchMyTokens')
      .mockResolvedValueOnce([])
      .mockResolvedValueOnce([
        {
          _id: 't3',
          tokenNumber: 3,
          status: 'WAITING',
          queuePosition: 3,
          peopleAhead: 2,
          estimatedWaitMinutes: 20,
          clinicId: { _id: 'c1', name: 'Harborview Clinic', averageServiceMinutes: 10 },
          sessionId: { _id: 'q1', status: 'OPEN' }
        }
      ]);

    const joinSpy = vi.spyOn(queueService, 'joinQueue').mockResolvedValue({
      token: { _id: 't3', tokenNumber: 3, status: 'WAITING' }
    });

    render(
      <MemoryRouter>
        <PatientDashboard />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Harborview Clinic')).toBeInTheDocument();
    });

    const joinBtn = screen.getByRole('button', { name: /Join Queue/i });
    await userEvent.click(joinBtn);

    expect(joinSpy).toHaveBeenCalledWith({ clinicId: 'c1', sessionId: 'q1' });
    await waitFor(() => {
      expect(fetchTokensSpy).toHaveBeenCalledTimes(2);
      expect(screen.getAllByText('#3')).toHaveLength(2);
      expect(screen.getByText('~20 min')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /Already in Queue/i })).toBeDisabled();
    });
  });
});
