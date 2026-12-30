import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import { createRequire } from 'node:module';
import ts from 'typescript';
import {
  createSessionStore,
  selectIsOrganizerWorkspace,
} from '../src/features/session/stores/createSessionStore.ts';

const require = createRequire(import.meta.url);
const source = readFileSync(new URL('../src/app/_layout.tsx', import.meta.url), 'utf8');
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
});

function getRootRoutes(store) {
  const module = { exports: {} };
  const Stack = Object.assign(() => null, { Screen: 'Screen', Protected: 'Protected' });
  const imports = {
    'react/jsx-runtime': require('react/jsx-runtime'),
    'expo-router': { Stack },
    'react-native': { View: 'View', ActivityIndicator: 'ActivityIndicator' },
    '@/constants/theme': { colors: {} },
    '@/features/session/mockMode': { mockSessionEnabled: true },
    '@/features/session/stores/sessionStore': {
      selectIsOrganizerWorkspace,
      useSessionStore: (selector) => selector({ ...store.getState(), hasHydrated: true }),
    },
    'react-native-safe-area-context': { SafeAreaProvider: 'SafeAreaProvider' },
    '@/features/location/hooks/useInitialLocation': { useInitialLocation: () => {} },
    '../../global.css': {},
  };
  runInNewContext(outputText, {
    exports: module.exports,
    require: (name) => {
      assert.ok(name in imports, 'Unexpected root layout import: ' + name);
      return imports[name];
    },
  });

  const routes = new Map();
  function visit(element, blocked = false, redirectTo) {
    if (element.type === 'Screen') {
      routes.set(element.props.name, { blocked, redirectTo });
      return;
    }
    const guardFails = !blocked && element.type === 'Protected' && !element.props.guard;
    for (const child of [element.props.children].flat().filter(Boolean)) {
      visit(child, blocked || guardFails, guardFails ? element.props.redirectTo : redirectTo);
    }
  }
  visit(module.exports.default());
  return routes;
}

test('organizer sign-in removes search and attendee modals and redirects to the organizer workspace', () => {
  const store = createSessionStore();
  const attendeeRoutes = ['(tabs)', 'search', 'events/[id]', 'location', 'sign-in'];
  const before = getRootRoutes(store);
  for (const route of attendeeRoutes) assert.equal(before.get(route).blocked, false);

  store.getState().signIn('organizer');
  const after = getRootRoutes(store);
  for (const route of attendeeRoutes) {
    assert.deepEqual(after.get(route), { blocked: true, redirectTo: 'organizer' });
  }
  assert.equal(after.get('organizer').blocked, false);

  store.getState().setWorkspace('attendee');
  const switched = getRootRoutes(store);
  assert.deepEqual(switched.get('organizer'), { blocked: true, redirectTo: '(tabs)' });
  for (const route of attendeeRoutes) assert.equal(switched.get(route).blocked, false);
});
