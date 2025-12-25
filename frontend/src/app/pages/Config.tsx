import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import client from '../../api/client';

const configSchema = z.object({
  key: z.string().min(1, 'Key is required'),
  value: z.string().min(1, 'Value is required'),
});

const Config = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(configSchema),
  });

  const onSubmit = async (data: any) => {
    await (client as any).api.config.$post({ json: data });
  };

  return (
    <div className="min-h-screen bg-background text-foreground p-8">
      <h1 className="text-3xl font-bold mb-8">Configuration</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label htmlFor="key" className="block mb-2">
            Key
          </label>
          <input
            id="key"
            {...register('key')}
            className="w-full bg-input text-foreground px-3 py-2 rounded-md border border-input"
          />
          {errors.key && <p className="text-destructive mt-1">{errors.key.message}</p>}
        </div>
        <div>
          <label htmlFor="value" className="block mb-2">
            Value
          </label>
          <input
            id="value"
            {...register('value')}
            className="w-full bg-input text-foreground px-3 py-2 rounded-md border border-input"
          />
          {errors.value && <p className="text-destructive mt-1">{errors.value.message}</p>}
        </div>
        <button
          type="submit"
          className="bg-primary text-primary-foreground px-4 py-2 rounded-md font-medium"
        >
          Save
        </button>
      </form>
    </div>
  );
};

export default Config;