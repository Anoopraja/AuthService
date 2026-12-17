import { forwardRef } from 'react';
import * as D from '@radix-ui/react-dialog';
export const Button = ({ className = '', type = 'button', ...p }) => <button type={type} className={`rounded-md bg-blue-700 px-3 py-2 text-sm font-medium text-white hover:bg-blue-600 disabled:opacity-40 ${className}`} {...p} />;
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
    <D.Trigger className="text-sm text-red-600 underline">{label}</D.Trigger>
    <D.Portal><D.Overlay className="fixed inset-0 bg-black/60" />
      <D.Content className="fixed left-1/2 top-1/2 w-80 -translate-x-1/2 -translate-y-1/2 rounded-lg bg-white p-5 text-black dark:bg-neutral-900 dark:text-white">
        <D.Title className="font-semibold">{title}</D.Title>
        <D.Description className="my-3 text-sm">This cannot be undone.</D.Description>
        <div className="flex justify-end gap-3"><D.Close className="text-sm">Cancel</D.Close><D.Close asChild><Button onClick={onConfirm}>{label}</Button></D.Close></div>
      </D.Content>
    </D.Portal>
  </D.Root>
);
