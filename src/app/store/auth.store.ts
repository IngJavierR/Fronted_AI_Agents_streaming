import { signalStore, withState, withMethods, patchState } from '@ngrx/signals';
import { User } from '../core/models/user.model';

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  loading: false,
  error: null,
};

export const AuthStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withMethods((store) => ({
    setUser(user: User | null) {
      patchState(store, { user, isAuthenticated: !!user });
    },
    setLoading(loading: boolean) {
      patchState(store, { loading });
    },
    setError(error: string | null) {
      patchState(store, { error });
    },
    clearAuth() {
      patchState(store, initialState);
    }
  }))
);
