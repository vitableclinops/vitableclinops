import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

/** Saved local license details for the open directory profile. */
export function useDirectoryProviderLicenses(profileId: string) {
  return useQuery({
    queryKey: ['directory-provider-licenses', profileId],
    enabled: !!profileId,
    refetchOnWindowFocus: true,
    refetchInterval: 60_000,
    queryFn: async () => {
      const licenses = [];
      for (let offset = 0; ; ) {
        const { data, error } = await supabase.from('provider_licenses')
          .select('id, profile_id, state_abbreviation, license_number, status, issue_date, expiration_date')
          .eq('profile_id', profileId).order('id').range(offset, offset + 999);
        if (error) throw error;
        if (!data?.length) break;
        licenses.push(...data);
        offset += data.length;
      }
      return licenses;
    },
  });
}