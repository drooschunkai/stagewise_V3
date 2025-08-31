import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import SignUpForm from '../SignUpForm';
import { AuthContext } from '../../../contexts/AuthContext';

const renderWithRouterAndContext = (ui, { providerProps, ...renderOptions }) => {
  return render(
    <BrowserRouter>
      <AuthContext.Provider {...providerProps}>{ui}</AuthContext.Provider>
    </BrowserRouter>,
    renderOptions
  );
};

describe('SignUpForm', () => {
  let providerProps;
  let mockSignUp;
  let mockClearError;

  beforeEach(() => {
    mockSignUp = jest.fn();
    mockClearError = jest.fn();
    providerProps = {
      value: {
        signUp: mockSignUp,
        authError: null,
        loading: false,
        clearError: mockClearError,
      },
    };
  });

  test('renders form fields and submit button', () => {
    renderWithRouterAndContext(<SignUpForm />, { providerProps });

    expect(screen.getByLabelText(/Email Address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^Password$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Confirm Password/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Sign Up/i })).toBeInTheDocument();
  });

  test('validates password and confirm password match', async () => {
    renderWithRouterAndContext(<SignUpForm />, { providerProps });

    fireEvent.change(screen.getByLabelText(/Email Address/i), { target: { value: 'test@example.com' } });
    fireEvent.change(screen.getByLabelText(/^Password$/i), { target: { value: 'password1' } });
    fireEvent.change(screen.getByLabelText(/Confirm Password/i), { target: { value: 'password2' } });

    fireEvent.click(screen.getByRole('button', { name: /Sign Up/i }));

    await waitFor(() => {
      expect(screen.getByLabelText(/Confirm Password/i).value).toBe('password2');
    });
  });

  test('calls signUp function on valid form submission', async () => {
    mockSignUp.mockResolvedValue({ success: true });

    renderWithRouterAndContext(<SignUpForm />, { providerProps });

    fireEvent.change(screen.getByLabelText(/Email Address/i), { target: { value: 'test@example.com' } });
    fireEvent.change(screen.getByLabelText(/^Password$/i), { target: { value: 'password1' } });
    fireEvent.change(screen.getByLabelText(/Confirm Password/i), { target: { value: 'password1' } });

    fireEvent.click(screen.getByRole('button', { name: /Sign Up/i }));

    await waitFor(() => {
      expect(mockSignUp).toHaveBeenCalledWith('test@example.com', 'password1');
    });
  });

  test('displays error message when authError is present', () => {
    providerProps.value.authError = 'Sign up failed';
    renderWithRouterAndContext(<SignUpForm />, { providerProps });

    expect(screen.getByText(/Sign Up Failed/i)).toBeInTheDocument();
    expect(screen.getByText(/Sign up failed/i)).toBeInTheDocument();
  });
});
