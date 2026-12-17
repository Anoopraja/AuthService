import { forwardRef } from 'react';
import * as D from '@radix-ui/react-dialog';
export const Button = ({ className = '', type = 'button', ...p }) => <button type={type} className={`rounded-md bg-violet-700 px-3 py-2 text-sm font-medium text-white hover:bg-violet-600 disabled:opacity-40 ${className}`} {...p} />;
export const Input = forwardRef(({ label, error, ...p }, ref) => (
  <label className="block text-sm">{label}
    <input ref={ref} aria-invalid={!!error} className="mt-1 block w-full rounded-md border border-neutral-500/50 bg-transparent px-3 py-2" {...p} />
    {error && <span role="alert" className="text-red-600">{error}</span>}
  </label>
));
export function AddForm({ label, type = 'text', onAdd, pending }) {
  const submit = (e) => { e.preventDefault(); const f = e.currentTarget; onAdd(f.elements.v.value.trim(), () => f.reset()); };
  return <form onSubmit={submit} className="flex items-end gap-2"><Input label={label} name="v" type={type} required pattern=".*\S.*" /><Button type="submit" disabled={pending}>Add</Button></form>;
}
export const Confirm = ({ label, title, onConfirm }) => (
  <D.Root>
    <D.Trigger className="text-sm font-medium text-red-600 hover:text-red-500">{label}</D.Trigger>
    <D.Portal><D.Overlay className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm" />
      <D.Content className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-lg border border-neutral-200 bg-white p-5 text-neutral-950 shadow-2xl dark:border-neutral-800 dark:bg-neutral-950 dark:text-white">
        <D.Title className="text-base font-semibold">{title}</D.Title>
        <D.Description className="mt-2 text-sm text-neutral-500">This action cannot be undone.</D.Description>
        <div className="mt-6 flex justify-end gap-2"><D.Close asChild><Button variant="secondary">Cancel</Button></D.Close><D.Close asChild><Button variant="danger" onClick={onConfirm}>{label}</Button></D.Close></div>
      </D.Content>
    </D.Portal>
  </D.Root>
);
