import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { localDirectoryStateMap } from '@/lib/directoryLicensedStates';

/** Shared inventory for directory rows, filters, profile summaries and exports. */
export function useDirectoryLocalStates(enabled = true) {
  return useQuery({
    queryKey: ['provider_directory_state_map'], enabled,
    staleTime: 0, refetchOnWindowFocus: true, refetchInterval: 60_000,
    queryFn: async () => {
      const selections = [];
      const licenses = [];
      // Continue until empty: the server may cap responses below the requested page size.
      for (let offset = 0; ; ) {
        const { data, error } = await supabase.from('provider_state_status')
          .select('id, provider_id, state_abbreviation').order('id').range(offset, offset + 999);
        if (error) throw error;
        if (!data?.length) break;
        selections.push(...data); offset += data.length;
      }
      for (let offset = 0; ; ) {
        const { data, error } = await supabase.from('provider_licenses')
          .select('id, profile_id, state_abbreviation, status, expiration_date, issue_date').order('id').range(offset, offset + 999);
        if (error) throw error;
        if (!data?.length) break;
        licenses.push(...data); offset += data.length;
      }
      return localDirectoryStateMap(selections, licenses);
    },
  });
}