'use client';

import { useId, useState, type ChangeEvent } from 'react';

const MAX_PHOTOS = 5;
const MAX_BYTES = 5 * 1024 * 1024;
const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

function validatePhotos(files: File[]): string | null {
  if (files.length > MAX_PHOTOS) return `Escolha no máximo ${MAX_PHOTOS} fotos.`;
  if (files.some((file) => !ACCEPTED_TYPES.includes(file.type))) return 'Use JPG, PNG ou WebP.';
  if (files.some((file) => file.size > MAX_BYTES)) return 'Cada foto pode ter até 5 MB.';
  return null;
}

/** Seleção inválida não é aceita: o campo é limpo e o motivo aparece abaixo. */
export function MortalityPhotosField({
  disabled,
  onChange,
}: Readonly<{ disabled?: boolean; onChange: (files: File[]) => void }>) {
  const id = useId();
  const [error, setError] = useState<string | null>(null);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    const problem = validatePhotos(files);
    if (problem) event.target.value = '';
    setError(problem);
    onChange(problem ? [] : files);
  }

  return (
    <div className="space-y-1">
      <label htmlFor={id} className="block text-sm font-medium text-slate-700">
        Fotos
      </label>
      <input
        id={id}
        type="file"
        name="photos"
        multiple
        accept={ACCEPTED_TYPES.join(',')}
        disabled={disabled}
        onChange={handleChange}
        aria-describedby={`${id}-help`}
        aria-invalid={Boolean(error)}
        className="block w-full text-sm text-slate-600 file:mr-3 file:rounded-md file:border file:border-slate-200 file:bg-white file:px-3 file:py-1.5 file:text-sm file:font-medium"
      />
      <p
        id={`${id}-help`}
        aria-live="polite"
        className={`text-xs ${error ? 'text-destructive' : 'text-slate-500'}`}
      >
        {error ?? `Até ${MAX_PHOTOS} fotos JPG, PNG ou WebP, com até 5\u00a0MB e 4000\u00a0×\u00a04000\u00a0px.`}
      </p>
    </div>
  );
}
