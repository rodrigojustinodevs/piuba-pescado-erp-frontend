import { renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const state = vi.hoisted(() => ({ reason: null as string | null, showWarning: vi.fn() }));
vi.mock('@/shared/contexts/AuthContext', () => ({
  useAuthContext: () => ({ user: { role: 'manager' } }),
}));
vi.mock('@/shared/contexts/ToastContext', () => ({
  useToast: () => ({ showWarning: state.showWarning }),
}));
vi.mock('./useEntitlements', () => ({
  useEntitlements: () => ({ blockReason: () => state.reason }),
}));

import { useActionGuard } from './useActionGuard';

describe('guardWrites', () => {
  beforeEach(() => {
    state.reason = null;
    state.showWarning.mockClear();
  });

  it('em somente leitura, só "Ver detalhes" executa; o resto mostra o motivo', () => {
    state.reason = 'somente leitura';
    const view = vi.fn();
    const edit = vi.fn();
    const { result } = renderHook(() => useActionGuard());
    const actions = result.current.guardWrites([
      { label: 'Ver detalhes', onClick: view },
      { label: 'Editar', onClick: edit },
    ]);
    actions.forEach((action) => action.onClick?.());
    expect(view).toHaveBeenCalledOnce();
    expect(edit).not.toHaveBeenCalled();
    expect(state.showWarning).toHaveBeenCalledExactlyOnceWith('somente leitura');
  });

  it('com a escrita liberada, as ações passam sem mudança', () => {
    const { result } = renderHook(() => useActionGuard());
    const actions = [{ label: 'Editar', onClick: vi.fn() }];
    expect(result.current.guardWrites(actions)).toEqual(actions);
  });
});
