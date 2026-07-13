import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type {Moment, Profile} from '../types';

const STORAGE_KEY = 'aura/v1';

type State = {
  hydrated: boolean;
  profile: Profile | null;
  moments: Moment[];
};

type Action =
  | {type: 'hydrate'; payload: Pick<State, 'profile' | 'moments'>}
  | {type: 'setProfile'; payload: Profile}
  | {type: 'addMoment'; payload: Moment}
  | {type: 'deleteMoment'; payload: {id: string}}
  | {type: 'reset'};

const initialState: State = {hydrated: false, profile: null, moments: []};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'hydrate':
      return {...state, ...action.payload, hydrated: true};
    case 'setProfile':
      return {...state, profile: action.payload};
    case 'addMoment':
      return {...state, moments: [action.payload, ...state.moments]};
    case 'deleteMoment':
      return {
        ...state,
        moments: state.moments.filter(m => m.id !== action.payload.id),
      };
    case 'reset':
      return {...initialState, hydrated: true};
    default:
      return state;
  }
}

type Store = State & {
  setProfile: (profile: Profile) => void;
  addMoment: (moment: Omit<Moment, 'id' | 'ts'> & Partial<Pick<Moment, 'ts'>>) => void;
  deleteMoment: (id: string) => void;
  reset: () => void;
};

const StoreContext = createContext<Store | null>(null);

function makeId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function StoreProvider({children}: {children: React.ReactNode}) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    let cancelled = false;
    AsyncStorage.getItem(STORAGE_KEY)
      .then(raw => {
        if (cancelled) {
          return;
        }
        const parsed = raw ? JSON.parse(raw) : {};
        dispatch({
          type: 'hydrate',
          payload: {
            profile: parsed.profile ?? null,
            moments: Array.isArray(parsed.moments) ? parsed.moments : [],
          },
        });
      })
      .catch(() => {
        if (!cancelled) {
          dispatch({type: 'hydrate', payload: {profile: null, moments: []}});
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!state.hydrated) {
      return;
    }
    AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({profile: state.profile, moments: state.moments}),
    ).catch(() => {});
  }, [state.hydrated, state.profile, state.moments]);

  const setProfile = useCallback((profile: Profile) => {
    dispatch({type: 'setProfile', payload: profile});
  }, []);

  const addMoment = useCallback(
    (moment: Omit<Moment, 'id' | 'ts'> & Partial<Pick<Moment, 'ts'>>) => {
      dispatch({
        type: 'addMoment',
        payload: {...moment, id: makeId(), ts: moment.ts ?? Date.now()},
      });
    },
    [],
  );

  const deleteMoment = useCallback((id: string) => {
    dispatch({type: 'deleteMoment', payload: {id}});
  }, []);

  const reset = useCallback(() => {
    dispatch({type: 'reset'});
  }, []);

  const value = useMemo(
    () => ({...state, setProfile, addMoment, deleteMoment, reset}),
    [state, setProfile, addMoment, deleteMoment, reset],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): Store {
  const store = useContext(StoreContext);
  if (!store) {
    throw new Error('useStore must be used inside <StoreProvider>');
  }
  return store;
}
