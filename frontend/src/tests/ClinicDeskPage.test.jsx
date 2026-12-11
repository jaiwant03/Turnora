import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import * as AuthContext from '../context/AuthContext';
import { ClinicDeskPage } from '../pages/ClinicDeskPage';
import * as clinicService from '../services/clinicService';
import * as queueService from '../services/queueService';
import { USER_ROLES } from '../utils/constants';

vi.mock('../hooks/useQueueSocket', () => ({
  useQueueSocket: vi.fn()
}));

describe('ClinicDeskPage', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    vi.spyOn(AuthContext, 'useAuth').mockReturnValue({
      user: { _id: 'o1', name: 'Dr. Smith', role: USER_ROLES.CLINIC_OWNER },
      loading: false,
      logout: vi.fn()
    });
  });

  it('displays clinic queue state and calls next patient', async () => {
    vi.spyOn(clinicService, 'fetchClinics').mockResolvedValue([
      {
        _id: 'c1',
        name: 'Summit Care Clinic',
        description: 'Walk-in medical clinic',
        address: '44 Summit Rd',
        contactNumber: '555-4400',
        averageServiceMinutes: 10
      }
    ]);

    vi.spyOn(queueService, 'fetchClinicQueue').mockResolvedValue({
      session: { _id: 'q1', clinicId: 'c1', sessionDate: '2026-12-11', status: 'OPEN' },
      stats: { waitingCount: 1, completedCount: 2 },
      currentToken: null,
      waitingTokens: [
        { _id: 't5', tokenNumber: 5, status: 'WAITING', patientName: 'John Roe', joinedAt: new Date().toISOString() }
      ],
      recentTokens: []
    });

    const callNextSpy = vi.spyOn(queueService, 'callNextPatient').mockResolvedValue({
      session: { _id: 'q1', clinicId: 'c1', sessionDate: '2026-12-11', status: 'OPEN' },
      stats: { waitingCount: 0, completedCount: 2 },
      currentToken: { _id: 't5', tokenNumber: 5, status: 'CALLED', patientName: 'John Roe' },
      waitingTokens: [],
      recentTokens: []
    });

    render(
      <MemoryRouter>
        <ClinicDeskPage />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Summit Care Clinic')).toBeInTheDocument();
      expect(screen.getByText(/#5 — John Roe/i)).toBeInTheDocument();
    });

    const callNextBtn = screen.getByRole('button', { name: /Call Next Patient/i });
    await userEvent.click(callNextBtn);

    expect(callNextSpy).toHaveBeenCalledWith('q1');
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Mark as Serving/i })).toBeInTheDocument();
    });
  });
});
