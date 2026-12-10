import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { AddProviderToStateDialog } from '@/components/state-compliance/AddProviderToStateDialog';
import { InitiateLicensureDialog } from '@/components/licensure/InitiateLicensureDialog';
import { useAllLicensureApplications, useStateTemplates } from '@/hooks/useLicensureApplications';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { AppSidebar } from '@/components/AppSidebar';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { RelatedLinksCard } from '@/components/navigation/RelatedLinksCard';
import { DataFreshnessIndicator } from '@/components/DataFreshnessIndicator';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useAuth } from '@/hooks/useAuth';
import { useStateCompliance } from '@/hooks/useStateCompliance';
import { supabase } from '@/integrations/supabase/client';
import {
  MapPin,
  Users,
  FileText,
  Shield,
  ChevronRight,
  ExternalLink,
  Calendar,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Pill,
  Edit,
  ArrowLeft,
  BookOpen,
  Gauge,
  DollarSign,
  Activity,
} from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { cn, formatDisplayDate } from '@/lib/utils';
import { StateActiveProvidersCard } from '@/components/states/StateActiveProvidersCard';
import { StateRequirementLine } from '@/components/states/StateRequirementLine';
import { stripDrPrefix } from '@/lib/directShiftsPhysicians';
import { ProviderInstructionsCopy } from '@/components/state-compliance/ProviderInstructionsCopy';

interface AgreementWithProviders {
  id: string;
  physician_name: string;
  physician_email: string;
  workflow_status: string;
  meeting_cadence: string | null;
  start_date: string | null;
  providers: {
    id: string;
    provider_name: string;
    provider_email: string;
    is_active: boolean;
  }[];
}

interface ProviderLicense {
  id: string;
  profile_id: string;
  state_abbreviation: string;
  license_number: string | null;
  license_type: string | null;
  status: string | null;
  expiration_date: string | null;
  provider_name?: string;
  provider_email?: string;
}

export default function StateDetailPage() {
  const { stateAbbr } = useParams<{ stateAbbr: string }>();
  const navigate = useNavigate();
  const { profile, roles } = useAuth();
  const { allData: complianceData, getStateCompliance, loading: complianceLoading } = useStateCompliance();
  
  const [agreements, setAgreements] = useState<AgreementWithProviders[]>([]);
  const stateCompliance = stateAbbr ? getStateCompliance(stateAbbr) : null;
  const [licenses, setLicenses] = useState<ProviderLicense[]>([]);
  const [loading, setLoading] = useState(true);
  const [showLicensureDialog, setShowLicensureDialog] = useState(false);
  const { applications: licensureApps, refetch: refetchLicensure } = useAllLicensureApplications(stateAbbr || undefined);
  const { templates: licensureTemplates, loading: templatesLoading } = useStateTemplates(stateAbbr || undefined);

  

  const userRole = roles.includes('admin') ? 'admin' :
                   roles.includes('physician') ? 'physician' : 'provider';

  const today = new Date().toISOString().slice(0, 10);
  const { data: stateOps } = useQuery({
    queryKey: ['state_ops_summary', stateAbbr, today],
    enabled: !!stateAbbr,
    queryFn: async () => {
      const [activationRes, slotsRes, slaRes] = await Promise.all([
        supabase
          .from('state_activation')
          .select('is_active')
          .eq('state_abbreviation', stateAbbr!)
          .maybeSingle(),
        supabase
          .from('state_leftover_slots')
          .select('unfilled_slots')
          .eq('state_abbreviation', stateAbbr!)
          .eq('slot_date', today)
          .eq('window_type', 'historical')
          .maybeSingle(),
        supabase
          .from('state_sla_attainment')
          .select('sla_pct, created_at')
          .eq('state_abbreviation', stateAbbr!)
          .order('created_at', { ascending: false })
          .limit(1)
          .maybeSingle(),
      ]);
      return {
        isActive: activationRes.data?.is_active ?? false,
        slotsToday: slotsRes.data?.unfilled_slots ?? null,
        slaPct: slaRes.data?.sla_pct ?? null,
      };
    },
    staleTime: 5 * 60_000,
  });

  useEffect(() => {
    if (!stateAbbr) return;

    const fetchData = async () => {
      setLoading(true);
      
      // Fetch agreements for this state
      const { data: agreementsData } = await supabase
        .from('collaborative_agreements')
        .select('id, physician_name, physician_email, workflow_status, meeting_cadence, start_date')
        .eq('state_abbreviation', stateAbbr);

      if (agreementsData) {
        // Fetch providers for each agreement
        const agreementsWithProviders = await Promise.all(
          agreementsData.map(async (agreement) => {
            const { data: providers } = await supabase
              .from('agreement_providers')
              .select('id, provider_name, provider_email, is_active')
              .eq('agreement_id', agreement.id);
            
            return {
              ...agreement,
              providers: providers || [],
            };
          })
        );
        setAgreements(agreementsWithProviders);
      }

      // Fetch licenses for this state with provider info
      const { data: licensesData } = await supabase
        .from('provider_licenses')
        .select(`
          id,
          profile_id,
          state_abbreviation,
          license_number,
          license_type,
          status,
          expiration_date,
          provider_email
        `)
        .eq('state_abbreviation', stateAbbr);

      if (licensesData) {
        // Get provider names
        const profileIds = [...new Set(licensesData.map(l => l.profile_id).filter(Boolean))];
        const { data: profiles } = await supabase
          .from('profiles')
          .select('id, full_name, email')
          .in('id', profileIds);

        const licensesWithNames = licensesData.map(license => ({
          ...license,
          provider_name: profiles?.find(p => p.id === license.profile_id)?.full_name || 'Unknown',
          provider_email: profiles?.find(p => p.id === license.profile_id)?.email || license.provider_email,
        }));
        setLicenses(licensesWithNames);
      }

      setLoading(false);
    };

    fetchData();
  }, [stateAbbr]);

  const activeAgreements = agreements.filter(a => a.workflow_status === 'active');
  const activeProviders = agreements.flatMap(a => a.providers.filter(p => p.is_active));
  const uniqueProviders = [...new Map(activeProviders.map(p => [p.provider_email, p])).values()];
  const uniquePhysicians = [...new Map(agreements.map(a => [a.physician_email, a])).values()];

  // Physician capacity: count active providers per physician in this state
  const ratioLimit = stateCompliance?.np_md_ratio_limit;
  const physicianCapacity = (() => {
    const grouped = new Map<string, { name: string; email: string; agreementIds: string[]; activeProviders: number }>();
    activeAgreements.forEach(a => {
      const key = a.physician_email || a.physician_name;
      const existing = grouped.get(key);
      const activeCount = a.providers.filter(p => p.is_active).length;
      if (existing) {
        existing.activeProviders += activeCount;
        existing.agreementIds.push(a.id);
      } else {
        grouped.set(key, { name: a.physician_name, email: a.physician_email, agreementIds: [a.id], activeProviders: activeCount });
      }
    });
    return Array.from(grouped.values()).map(p => ({
      name: p.name,
      email: p.email,
      agreementId: p.agreementIds[0],
      activeProviders: p.activeProviders,
      limit: ratioLimit,
      atCapacity: ratioLimit != null && p.activeProviders >= ratioLimit,
      utilization: ratioLimit != null ? Math.round((p.activeProviders / ratioLimit) * 100) : null,
    }));
  })();

  const breadcrumbs = [
    { label: 'States', href: '/admin/states' },
    { label: stateCompliance?.state_name || stateAbbr || 'State' },
  ];

  if (!stateAbbr) {
    return <div>State not found</div>;
  }

  return (
    <div className="min-h-screen bg-background">
      <AppSidebar 
        userRole={userRole}
        userName={profile?.full_name || 'User'}
        userEmail={profile?.email || ''}
        userAvatarUrl={profile?.avatar_url || undefined}
      />
      
      <main className="ml-16 lg:ml-64 transition-all duration-300">
        <div className="p-4 md:p-6 lg:p-8">
          {/* Breadcrumbs */}
          <Breadcrumbs items={breadcrumbs} className="mb-4" />

          {/* Back button */}
          <Link to="/admin/states" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4">
            <ArrowLeft className="h-4 w-4" />
            Back to States
          </Link>

          {/* Header */}
          <div className="flex items-start justify-between mb-8">
            <div className="flex items-center gap-4">
              <div className={cn(
                'flex h-16 w-16 items-center justify-center rounded-xl text-2xl font-bold',
                stateCompliance?.fpa_status === 'FPA' ? 'bg-success/10 text-success' : 'bg-primary/10 text-primary'
              )}>
                {stateAbbr}
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">
                  {stateCompliance?.state_name || stateAbbr}
                </h1>
                <div className="flex items-center gap-2 mt-1">
                  {stateCompliance?.fpa_status === 'FPA' ? (
                    <Badge className="bg-success/10 text-success border-0">
                      <Shield className="h-3 w-3 mr-1" />
                      Full Practice Authority
                    </Badge>
                  ) : stateCompliance?.ca_required ? (
                    <Badge variant="secondary">
                      <Users className="h-3 w-3 mr-1" />
                      Collaborative Agreement Required
                    </Badge>
                  ) : (
                    <Badge variant="outline">Supervision Varies</Badge>
                  )}
                  {stateCompliance?.nlc && (
                    <Badge variant="outline">NLC Member</Badge>
                  )}
                </div>
              </div>
            </div>
            
            {roles.includes('admin') && (
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setShowLicensureDialog(true)}>
                  <FileText className="h-4 w-4 mr-2" />
                  Add Provider to State
                </Button>
                <Button variant="outline" onClick={() => navigate(`/admin/states?tab=requirements&edit=${stateAbbr?.toUpperCase()}`)}>
                  <Edit className="h-4 w-4 mr-2" />
                  Edit State
                </Button>
              </div>
            )}
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-6">
              {stateAbbr && (() => { const c = getStateCompliance(stateAbbr); return (
                <StateRequirementLine state={stateAbbr} collabType={c?.collab_requirement_type} caRequired={c?.ca_required} />
              ); })()}
              {stateAbbr && <StateActiveProvidersCard state={stateAbbr} />}
              {/* Stats */}
              <div className="grid gap-4 md:grid-cols-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="text-2xl font-bold text-foreground">{uniqueProviders.length}</div>
                    <p className="text-sm text-muted-foreground">Active Providers</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="text-2xl font-bold text-foreground">{activeAgreements.length}</div>
                    <p className="text-sm text-muted-foreground">Active Agreements</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="text-2xl font-bold text-foreground">{uniquePhysicians.length}</div>
                    <p className="text-sm text-muted-foreground">Physicians</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="text-2xl font-bold text-foreground">{licenses.length}</div>
                    <p className="text-sm text-muted-foreground">Licenses</p>
                  </CardContent>
                </Card>
              </div>

              {/* Ops data freshness */}
              <DataFreshnessIndicator
                tables={['state_sla_attainment', 'state_leftover_slots']}
                variant="footer"
              />

              {/* Physician Capacity */}
              {ratioLimit != null && physicianCapacity.length > 0 && (
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-base">
                      <Gauge className="h-4 w-4" />
                      Physician Capacity
                      <Badge variant="outline" className="ml-auto text-xs font-normal">
                        Limit: {ratioLimit} NPs per physician
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {physicianCapacity.map(physician => (
                      <Link
                        key={physician.agreementId}
                        to={`/admin/agreements/${physician.agreementId}`}
                        className="flex items-center gap-4 p-3 rounded-lg border hover:bg-muted/50 transition-colors group"
                      >
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="font-medium text-sm truncate group-hover:text-primary transition-colors">
                              Dr. {stripDrPrefix(physician.name)}
                            </p>
                            {physician.atCapacity && (
                              <Badge variant="destructive" className="text-xs shrink-0">
                                <AlertTriangle className="h-3 w-3 mr-1" />
                                At Capacity
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-3 mt-1.5">
                            <Progress
                              value={physician.utilization ?? 0}
                              className={cn('h-2 flex-1', physician.atCapacity && '[&>div]:bg-destructive')}
                            />
                            <span className={cn(
                              'text-xs font-medium shrink-0',
                              physician.atCapacity ? 'text-destructive' : 'text-muted-foreground'
                            )}>
                              {physician.activeProviders}/{ratioLimit}
                            </span>
                          </div>
                        </div>
                        <ChevronRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                      </Link>
                    ))}
                  </CardContent>
                </Card>
              )}

              <Tabs defaultValue="compliance">
                <TabsList>
                  <TabsTrigger value="compliance">Compliance Requirements</TabsTrigger>
                  <TabsTrigger value="instructions">Licensure Instructions</TabsTrigger>
                  <TabsTrigger value="agreements">Agreements ({activeAgreements.length})</TabsTrigger>
                  <TabsTrigger value="providers">Providers ({uniqueProviders.length})</TabsTrigger>
                  <TabsTrigger value="licenses">Licenses ({licenses.length})</TabsTrigger>
                  <TabsTrigger value="licensure">Licensure Pipeline ({licensureApps.length})</TabsTrigger>
                </TabsList>

                <TabsContent value="compliance" className="mt-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>State Compliance Requirements</CardTitle>
                      <CardDescription>
                        Regulatory requirements for practicing in {stateCompliance?.state_name || stateAbbr}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* FPA Status */}
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-muted-foreground">Practice Authority</p>
                          <p className="font-medium">{stateCompliance?.fpa_status || 'Not specified'}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">CA Required</p>
                          <p className="font-medium">{stateCompliance?.ca_required ? 'Yes' : 'No'}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Meeting Cadence</p>
                          <p className="font-medium">{stateCompliance?.ca_meeting_cadence || 'Not specified'}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">NP:MD Ratio Limit</p>
                          <p className="font-medium">
                            {stateCompliance?.np_md_ratio_limit != null 
                              ? `${stateCompliance.np_md_ratio_limit} NPs per physician` 
                              : 'No limit'}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Rx Authority Required</p>
                          <p className="font-medium">{stateCompliance?.rxr_required ? 'Yes' : 'No'}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">NLC State</p>
                          <p className="font-medium">{stateCompliance?.nlc ? 'Yes' : 'No'}</p>
                        </div>
                      </div>

                      <Separator />

                      {/* Steps to confirm eligibility */}
                      {stateCompliance?.steps_to_confirm_eligibility && (
                        <>
                          <Separator />
                          <div>
                            <h4 className="font-medium mb-2">Steps to Confirm Eligibility</h4>
                            <div className="bg-muted/50 p-4 rounded-lg text-sm whitespace-pre-wrap">
                              {stateCompliance.steps_to_confirm_eligibility}
                            </div>
                          </div>
                        </>
                      )}

                      {stateCompliance?.knowledge_base_url && (
                        <Button variant="outline" asChild>
                          <a href={stateCompliance.knowledge_base_url} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="h-4 w-4 mr-2" />
                            View State Nursing Board
                          </a>
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="instructions" className="mt-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <BookOpen className="h-5 w-5" />
                        Step-by-Step Licensure Instructions
                      </CardTitle>
                      <CardDescription>
                        Provider-facing instructions for {stateCompliance?.state_name || stateAbbr} licensure
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Render templates from state_licensure_templates */}
                      {licensureTemplates.length > 0 ? (
                        licensureTemplates.map(template => (
                          <div key={template.id} className="space-y-4">
                            <div className="flex items-center justify-between">
                              <div>
                                <h3 className="font-semibold text-foreground">{template.designation_label}</h3>
                                <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                                  {template.estimated_fee && <span>Est. total fee: ${template.estimated_fee}</span>}
                                  {template.estimated_timeline && <span>• Timeline: {template.estimated_timeline}</span>}
                                </div>
                              </div>
                              <Badge variant="outline">{template.designation_type.replace(/_/g, ' ')}</Badge>
                            </div>

                            {template.notes && (
                              <p className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-lg">{template.notes}</p>
                            )}

                            <ProviderInstructionsCopy steps={template.steps || []} />

                            {/* Steps */}
                            <div className="space-y-3">
                              {(template.steps || []).map((step: any, idx: number) => (
                                <div key={idx} className="flex gap-3 p-4 rounded-lg border">
                                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-bold">
                                    {idx + 1}
                                  </div>
                                  <div className="flex-1 space-y-1">
                                    <p className="font-medium text-sm">{step.title}</p>
                                    <p className="text-sm text-muted-foreground whitespace-pre-wrap">{step.description}</p>
                                    <div className="flex items-center gap-3 pt-1">
                                      {step.fee_amount != null && step.fee_amount > 0 && (
                                        <Badge variant="secondary" className="text-xs">
                                          <DollarSign className="h-3 w-3 mr-0.5" />
                                          Fee: ${step.fee_amount}
                                        </Badge>
                                      )}
                                      {step.is_required && (
                                        <Badge variant="outline" className="text-xs">Required</Badge>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>

                            {template.application_url && (
                              <Button variant="outline" size="sm" asChild>
                                <a href={template.application_url} target="_blank" rel="noopener noreferrer">
                                  <ExternalLink className="h-4 w-4 mr-2" />
                                  Application Portal
                                </a>
                              </Button>
                            )}
                          </div>
                        ))
                      ) : stateCompliance?.knowledge_base_url ? (
                        <div className="space-y-4">
                          <div className="bg-muted/50 p-4 rounded-lg border border-muted">
                            <p className="text-sm text-muted-foreground mb-3">
                              Detailed step-by-step instructions and resources for applying for a license in {stateCompliance?.state_name}:
                            </p>
                            <Button variant="outline" asChild>
                              <a href={stateCompliance.knowledge_base_url} target="_blank" rel="noopener noreferrer">
                                <BookOpen className="h-4 w-4 mr-2" />
                                View Full Licensure Guide
                              </a>
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <p className="text-muted-foreground text-center py-8">
                          No licensure instructions available. Please configure a licensure template for this state.
                        </p>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="agreements" className="mt-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Active Collaborative Agreements</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {activeAgreements.length > 0 ? (
                        <div className="space-y-3">
                          {activeAgreements.map(agreement => (
                            <Link
                              key={agreement.id}
                              to={`/admin/agreements/${agreement.id}`}
                              className="flex items-center gap-4 p-4 rounded-lg border hover:bg-muted/50 transition-colors group"
                            >
                              <div className="flex-1">
                                <p className="font-medium text-foreground group-hover:text-primary transition-colors">
                                  Dr. {stripDrPrefix(agreement.physician_name)}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                  {agreement.providers.filter(p => p.is_active).length} active providers • {agreement.meeting_cadence || 'No cadence set'}
                                </p>
                              </div>
                              <Badge variant="secondary" className="bg-success/10 text-success">Active</Badge>
                              <ChevronRight className="h-5 w-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                            </Link>
                          ))}
                        </div>
                      ) : (
                        <p className="text-muted-foreground text-center py-8">
                          No active agreements for this state
                        </p>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="providers" className="mt-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Providers in {stateAbbr}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {uniqueProviders.length > 0 ? (
                        <div className="space-y-3">
                          {uniqueProviders.map(provider => (
                            <Link
                              key={provider.id}
                              to={`/directory?search=${encodeURIComponent(provider.provider_email)}`}
                              className="flex items-center gap-4 p-4 rounded-lg border hover:bg-muted/50 transition-colors group"
                            >
                              <Avatar className="h-10 w-10">
                                <AvatarFallback className="bg-primary/10 text-primary">
                                  {provider.provider_name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                                </AvatarFallback>
                              </Avatar>
                              <div className="flex-1">
                                <p className="font-medium text-foreground group-hover:text-primary transition-colors">
                                  {provider.provider_name}
                                </p>
                                <p className="text-sm text-muted-foreground">{provider.provider_email}</p>
                              </div>
                              <ChevronRight className="h-5 w-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                            </Link>
                          ))}
                        </div>
                      ) : (
                        <p className="text-muted-foreground text-center py-8">
                          No providers found for this state
                        </p>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="licenses" className="mt-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Licenses in {stateAbbr}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {licenses.length > 0 ? (
                        <div className="space-y-3">
                          {licenses.map(license => (
                            <div
                              key={license.id}
                              className="flex items-center gap-4 p-4 rounded-lg border"
                            >
                              <div className="flex-1">
                                <p className="font-medium text-foreground">
                                  {license.provider_name}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                  {license.license_type || 'License'} • {license.license_number || 'No number'}
                                </p>
                              </div>
                              <Badge 
                                variant={license.status === 'active' ? 'default' : 'secondary'}
                                className={license.status === 'active' ? 'bg-success/10 text-success' : ''}
                              >
                                {license.status || 'Unknown'}
                              </Badge>
                              {license.expiration_date && (
                                <span className="text-xs text-muted-foreground">
                                  Exp: {formatDisplayDate(license.expiration_date)}
                                </span>
                              )}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-muted-foreground text-center py-8">
                          No licenses found for this state
                        </p>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="licensure" className="mt-4">
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                      <CardTitle>Licensure Applications</CardTitle>
                      <Button size="sm" onClick={() => setShowLicensureDialog(true)}>
                        <FileText className="h-4 w-4 mr-2" />
                        New Application
                      </Button>
                    </CardHeader>
                    <CardContent>
                      {licensureApps.length > 0 ? (
                        <div className="space-y-3">
                          {licensureApps.map(app => (
                            <Link
                              key={app.id}
                              to={`/licensure/${app.id}`}
                              className="flex items-center gap-4 p-4 rounded-lg border hover:bg-muted/50 transition-colors group"
                            >
                              <div className="flex-1">
                                <p className="font-medium text-foreground group-hover:text-primary transition-colors">
                                  {app.provider_name}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                  {app.designation_label} • {app.status.replace(/_/g, ' ')}
                                </p>
                              </div>
                              <Badge variant="secondary" className={
                                app.status === 'approved' ? 'bg-success/10 text-success' :
                                app.status === 'in_progress' ? 'bg-warning/10 text-warning' :
                                app.status === 'submitted' ? 'bg-primary/10 text-primary' : ''
                              }>
                                {app.status.replace(/_/g, ' ')}
                              </Badge>
                              <ChevronRight className="h-5 w-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                            </Link>
                          ))}
                        </div>
                      ) : (
                        <p className="text-muted-foreground text-center py-8">
                          No licensure applications for this state yet.
                        </p>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>

            {/* Sidebar - Related Links */}
            <div className="space-y-6">
              {/* Ops coverage card */}
              {stateOps && (stateOps.isActive || stateOps.slotsToday !== null || stateOps.slaPct !== null) && (
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm flex items-center gap-2">
                      <Activity className="h-4 w-4 text-primary" />
                      Ops Coverage
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Status</span>
                      {stateOps.isActive ? (
                        <Badge className="bg-emerald-500 text-white text-xs">Active</Badge>
                      ) : (
                        <Badge variant="outline" className="text-xs text-muted-foreground">Inactive</Badge>
                      )}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Slots today</span>
                      <span className="font-mono font-semibold">
                        {stateOps.slotsToday !== null ? stateOps.slotsToday : '—'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">SLA attainment</span>
                      <span className={cn(
                        'font-mono font-semibold text-sm',
                        stateOps.slaPct === null ? 'text-muted-foreground' :
                        stateOps.slaPct >= 80 ? 'text-emerald-600' :
                        stateOps.slaPct >= 60 ? 'text-yellow-600' : 'text-destructive'
                      )}>
                        {stateOps.slaPct !== null ? `${stateOps.slaPct.toFixed(1)}%` : '—'}
                      </span>
                    </div>
                    <Link
                      to="/admin/ops"
                      className="flex items-center gap-1 text-xs text-primary hover:underline"
                    >
                      <Activity className="h-3 w-3" />
                      Open Ops Dashboard
                    </Link>
                  </CardContent>
                </Card>
              )}

              <RelatedLinksCard
                title="Quick Actions"
                links={[
                  {
                    label: 'View Provider Grid',
                    href: `/grid?state=${stateAbbr}`,
                    icon: Users,
                    description: 'Provider-state credentialing status',
                  },
                  {
                    label: 'New Agreement',
                    href: `/admin/agreements?state=${stateAbbr}`,
                    icon: FileText,
                    description: 'Start a new collaborative agreement',
                  },
                  {
                    label: 'State Compliance Data',
                    href: `/admin/states?tab=requirements&edit=${stateAbbr?.toUpperCase()}`,
                    icon: Shield,
                    description: 'Edit compliance requirements',
                  },
                ]}
              />

              {/* Knowledge Base Link */}
              <RelatedLinksCard
                title="Knowledge Base"
                links={[
                  {
                    label: `${stateCompliance?.state_name || stateAbbr} State Guide`,
                    href: `/knowledge?search=${encodeURIComponent(stateCompliance?.state_name || stateAbbr || '')}`,
                    icon: BookOpen,
                    description: 'SOPs, training, and compliance docs',
                  },
                ]}
              />

              <RelatedLinksCard
                title="Related Physicians"
                links={uniquePhysicians.map(p => ({
                  label: `Dr. ${stripDrPrefix(p.physician_name)}`,
                  href: `/physicians/${encodeURIComponent(p.physician_email)}`,
                  description: `${agreements.filter(a => a.physician_email === p.physician_email && a.workflow_status === 'active').length} agreements`,
                }))}
              />

              {stateCompliance?.knowledge_base_url && (
                <RelatedLinksCard
                  title="External Resources"
                  links={[
                    {
                      label: 'State Nursing Board',
                      href: stateCompliance.knowledge_base_url,
                      icon: ExternalLink,
                      external: true,
                    },
                  ]}
                />
              )}
            </div>
          </div>
        </div>
      </main>

      <AddProviderToStateDialog
        open={showLicensureDialog}
        onOpenChange={setShowLicensureDialog}
        states={[{ abbreviation: stateAbbr.toUpperCase(), name: stateCompliance?.state_name || stateAbbr.toUpperCase() }]}
        defaultState={stateAbbr.toUpperCase()}
      />
    </div>
  );
}
