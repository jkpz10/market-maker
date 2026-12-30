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
function getRoutes(store, layout = '_layout.tsx') {
  const source = readFileSync(new URL('../src/app/' + layout, import.meta.url), 'utf8');
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
  });
  const module = { exports: {} };
  const Stack = Object.assign(() => null, { Screen: 'Screen', Protected: 'Protected' });
  const imports = {
    'react/jsx-runtime': require('react/jsx-runtime'),
    'expo-router': { Stack, Tabs: Stack },
    'lucide-react-native': {},
    '@/components/ui/AppIcon': { AppIcon: 'AppIcon' },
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

test('organizer workspace protects attendee screens and preserves the common tabs', () => {
  const store = createSessionStore();
  const attendeeRoutes = ['search', 'events/[id]', 'location', 'sign-in'];
  for (const route of attendeeRoutes) assert.equal(getRoutes(store).get(route).blocked, false);

  store.getState().signIn('organizer');
  const after = getRoutes(store);
  for (const route of attendeeRoutes) assert.equal(after.get(route).blocked, true);
  assert.equal(after.get('(tabs)').blocked, false);

  store.getState().setWorkspace('attendee');
  const switched = getRoutes(store);
  for (const route of attendeeRoutes) assert.equal(switched.get(route).blocked, false);
  assert.equal(switched.get('(tabs)').blocked, false);
});

test('profile remains an eligible tab across organizer and personal workspace switches', () => {
  const store = createSessionStore();
  const tabs = () => getRoutes(store, '(tabs)/_layout.tsx');
  store.getState().signIn('organizer');
  for (const workspace of ['organizer', 'attendee', 'organizer', 'attendee']) {
    store.getState().setWorkspace(workspace);
    const routes = tabs();
    assert.equal(routes.get('profile').blocked, false);
    assert.equal(routes.get('index').blocked, workspace === 'organizer');
    for (const route of ['organizer/index', 'organizer/events', 'organizer/updates']) {
      assert.equal(routes.get(route).blocked, workspace !== 'organizer');
    }
    assert.equal(routes.get('saved').blocked, workspace === 'organizer');
  }
  store.getState().signOut();
  assert.equal(tabs().get('profile').blocked, true);
  assert.equal(tabs().get('index').blocked, false);
});
