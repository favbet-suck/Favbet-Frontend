import { z } from 'zod';
import { editIbanResponseDataShema } from './schemas';

export type EditIbanBody = {
  old: string;
  new: string;
  service_id: number;
};

export type EditIbanResponse = z.infer<typeof editIbanResponseDataShema>;
